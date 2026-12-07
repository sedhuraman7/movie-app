"""FastAPI WebSocket server for Hybrid Watch Party (Sync + P2P Stream + Live Voice + Chat)."""

from __future__ import annotations

import asyncio
import base64
import hashlib
import hmac
import json
import mimetypes
import os
import re
import secrets
import socket
import threading
import time
import uuid
import webbrowser
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

from fastapi import FastAPI, Header, HTTPException, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

BASE_DIR = Path(__file__).resolve().parent
STATIC_DIR = BASE_DIR / "static"

ROOM_ID_PATTERN = re.compile(r"^[a-zA-Z0-9_-]{2,40}$")
ALLOWED_MODES = {"sync", "stream", "url"}
ALLOWED_EMOJIS = {"😂", "🔥", "😱", "❤️", "👏", "🍿", "😭", "😮"}
HOST_FAILOVER_GRACE_SECONDS = 15.0


def now_ms() -> int:
    """Return current Unix timestamp in milliseconds."""
    return int(time.time() * 1000)


@dataclass
class Peer:
    """Connected participant in a watch party room."""

    peer_id: str
    name: str
    ws: WebSocket
    mic_enabled: bool = False
    has_file: bool = False
    file_name: str = ""
    file_size: int = 0
    joined_at: int = field(default_factory=now_ms)

    def to_public_dict(self, host_id: str) -> dict[str, Any]:
        """Serialize peer metadata without WebSocket handle."""
        return {
            "peerId": self.peer_id,
            "name": self.name,
            "isHost": self.peer_id == host_id,
            "micEnabled": self.mic_enabled,
            "hasFile": self.has_file,
            "fileName": self.file_name,
            "fileSize": self.file_size,
        }


@dataclass
class Room:
    """In-memory state for a single watch party room."""

    room_id: str
    host_id: str
    mode: str = "sync"
    allow_guest_control: bool = False
    video_url: str = ""
    host_media_path: str = ""
    stream_active: bool = False
    host_file_meta: dict[str, Any] = field(default_factory=dict)
    playback: dict[str, Any] = field(
        default_factory=lambda: {
            "isPlaying": False,
            "currentTime": 0.0,
            "playbackRate": 1.0,
            "updatedAt": now_ms(),
        }
    )
    peers: dict[str, Peer] = field(default_factory=dict)
    host_grace_task: asyncio.Task[None] | None = field(default=None, repr=False)

    def cancel_host_grace(self) -> None:
        """Cancel pending host failover timer when host reconnects or room empties."""
        if self.host_grace_task and not self.host_grace_task.done():
            self.host_grace_task.cancel()
        self.host_grace_task = None

    def snapshot(self) -> dict[str, Any]:
        """Return full room state payload for newly joined or resyncing peers."""
        return {
            "roomId": self.room_id,
            "hostId": self.host_id,
            "mode": self.mode,
            "allowGuestControl": self.allow_guest_control,
            "videoUrl": self.video_url,
            "streamActive": self.stream_active,
            "hostFileMeta": self.host_file_meta,
            "playback": self.playback,
            "peers": [p.to_public_dict(self.host_id) for p in self.peers.values()],
        }

    async def broadcast(self, payload: dict[str, Any], exclude_peer_id: str | None = None) -> None:
        """Send JSON payload in parallel with per-peer timeout so slow sockets never stall the room."""
        targets = [
            (pid, peer)
            for pid, peer in list(self.peers.items())
            if pid != exclude_peer_id
        ]
        if not targets:
            return

        async def _send_one(pid: str, peer: Peer) -> str | None:
            try:
                await asyncio.wait_for(peer.ws.send_json(payload), timeout=2.5)
                return None
            except Exception:
                return pid

        results = await asyncio.gather(*(_send_one(pid, peer) for pid, peer in targets))
        for dead_pid in results:
            if dead_pid:
                self.peers.pop(dead_pid, None)

    async def send_to(self, target_peer_id: str, payload: dict[str, Any]) -> bool:
        """Send JSON payload to a specific peer."""
        peer = self.peers.get(target_peer_id)
        if not peer:
            return False
        try:
            await asyncio.wait_for(peer.ws.send_json(payload), timeout=2.5)
            return True
        except Exception:
            return False


rooms: dict[str, Room] = {}

app = FastAPI(title="CineSync Watch Party", version="1.0.0")

# Allow separate static frontend hosting (e.g. Vercel/Netlify) to connect cleanly.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

if STATIC_DIR.exists():
    app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")


def _build_ice_servers() -> list[dict[str, Any]]:
    """Build free STUN list plus optional env-configured TURN relay."""
    ice_servers: list[dict[str, Any]] = [
        {
            "urls": [
                "stun:stun.l.google.com:19302",
                "stun:stun1.l.google.com:19302",
                "stun:stun2.l.google.com:19302",
            ]
        }
    ]
    turn_urls = os.getenv("TURN_URLS", "").strip()
    if turn_urls:
        entry: dict[str, Any] = {
            "urls": [u.strip() for u in turn_urls.split(",") if u.strip()]
        }
        turn_user = os.getenv("TURN_USERNAME", "").strip()
        turn_pass = os.getenv("TURN_CREDENTIAL", "").strip()
        if turn_user:
            entry["username"] = turn_user
        if turn_pass:
            entry["credential"] = turn_pass
        ice_servers.append(entry)
    return ice_servers


@app.get("/health")
async def health_check() -> dict[str, Any]:
    """Health check endpoint for Render keep-alive and monitoring."""
    return {"status": "ok", "activeRooms": len(rooms), "serverTime": now_ms()}


@app.get("/api/ice-config")
async def get_ice_config() -> dict[str, Any]:
    """Return WebRTC ICE server configuration."""
    return {"iceServers": _build_ice_servers()}


def _read_host_key() -> str:
    """Read runtime host key created by launch.py (never exposed publicly)."""
    key_file = BASE_DIR / ".host_key"
    if not key_file.exists():
        return ""
    try:
        return key_file.read_text(encoding="utf-8").strip()
    except OSError:
        return ""


def _pick_local_video_dialog() -> str:
    """Open a topmost native file dialog on the Host PC to pick one movie file."""
    import tkinter as tk
    from tkinter import filedialog

    root = tk.Tk()
    root.withdraw()
    try:
        root.attributes("-topmost", True)
        root.update()
        chosen = filedialog.askopenfilename(
            parent=root,
            title="Select Movie File to Stream to Friends",
            filetypes=[
                ("Video Files", "*.mp4 *.mov *.m4v *.webm *.mkv"),
                ("All Files", "*.*"),
            ],
        )
        return chosen or ""
    finally:
        root.destroy()


def _b64url(data: bytes) -> str:
    """Base64url encode without padding per RFC 7515."""
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode("ascii")


def _get_livekit_config() -> tuple[str, str, str]:
    """Read optional LiveKit Cloud SFU credentials and normalize WebSocket scheme."""
    url = os.getenv("LIVEKIT_URL", "").strip().rstrip("/")
    if url:
        if url.startswith("https://"):
            url = "wss://" + url[len("https://") :]
        elif url.startswith("http://"):
            url = "ws://" + url[len("http://") :]
        elif not url.startswith(("wss://", "ws://")):
            url = "wss://" + url
    return (
        url,
        os.getenv("LIVEKIT_API_KEY", "").strip(),
        os.getenv("LIVEKIT_API_SECRET", "").strip(),
    )


def _create_livekit_jwt(
    api_key: str,
    api_secret: str,
    room_id: str,
    peer_id: str,
    name: str,
    ttl_seconds: int = 21600,
) -> str:
    """Mint an HS256 LiveKit AccessToken JWT without heavy third-party dependencies."""
    now = int(time.time())
    header = {"alg": "HS256", "typ": "JWT"}
    payload = {
        "exp": now + ttl_seconds,
        "iss": api_key,
        "nbf": now - 10,
        "sub": peer_id,
        "name": name,
        "video": {
            "room": room_id,
            "roomJoin": True,
            "canPublish": True,
            "canSubscribe": True,
            "canPublishData": True,
        },
    }
    signing_input = (
        _b64url(json.dumps(header, separators=(",", ":")).encode("utf-8"))
        + "."
        + _b64url(json.dumps(payload, separators=(",", ":")).encode("utf-8"))
    )
    sig = hmac.new(api_secret.encode("utf-8"), signing_input.encode("ascii"), hashlib.sha256).digest()
    return f"{signing_input}.{_b64url(sig)}"


class LiveKitTokenRequest(BaseModel):
    roomId: str
    peerId: str
    name: str = "Friend"


@app.get("/api/server-info")
async def get_server_info() -> dict[str, Any]:
    """Return LAN IP, live public URL, and SFU capability."""
    port = int(os.getenv("PORT", "8000"))
    lan_ip = _get_local_ip()
    public_url = os.getenv("PUBLIC_URL", "").strip().rstrip("/")
    if not public_url:
        public_file = BASE_DIR / ".public_url"
        if public_file.exists():
            try:
                public_url = public_file.read_text(encoding="utf-8").strip().rstrip("/")
            except OSError:
                public_url = ""
    lk_url, lk_key, lk_secret = _get_livekit_config()
    return {
        "lanIp": lan_ip,
        "port": port,
        "lanUrl": f"http://{lan_ip}:{port}" if lan_ip != "127.0.0.1" else "",
        "publicUrl": public_url,
        "localHostPicker": bool(_read_host_key()),
        "livekitEnabled": bool(lk_url and lk_key and lk_secret),
    }


@app.post("/api/livekit/token")
async def issue_livekit_token(body: LiveKitTokenRequest) -> dict[str, Any]:
    """Issue a scoped LiveKit SFU room token when LiveKit env vars are configured."""
    if not ROOM_ID_PATTERN.match(body.roomId):
        raise HTTPException(status_code=400, detail="Invalid room ID")
    lk_url, lk_key, lk_secret = _get_livekit_config()
    if not (lk_url and lk_key and lk_secret):
        return {"enabled": False}
    clean_peer = str(body.peerId or uuid.uuid4().hex[:12])[:36]
    clean_name = _sanitize_name(body.name)
    token = _create_livekit_jwt(lk_key, lk_secret, body.roomId, clean_peer, clean_name)
    return {"enabled": True, "url": lk_url, "token": token}


@app.post("/api/rooms/{room_id}/pick-host-media")
async def pick_host_media(
    room_id: str,
    x_host_key: str = Header(default=""),
) -> dict[str, Any]:
    """Host-authenticated endpoint to select one local video file for HTTP range streaming."""
    if not ROOM_ID_PATTERN.match(room_id):
        raise HTTPException(status_code=400, detail="Invalid room ID")

    expected_key = _read_host_key()
    if not expected_key or not x_host_key or not secrets.compare_digest(x_host_key, expected_key):
        raise HTTPException(status_code=403, detail="Unauthorized host key")

    room = rooms.get(room_id)
    if not room:
        raise HTTPException(status_code=404, detail="Room not found")

    chosen_path = await asyncio.to_thread(_pick_local_video_dialog)
    if not chosen_path:
        return {"selected": False}

    file_path = Path(chosen_path)
    if not file_path.is_file():
        raise HTTPException(status_code=404, detail="Selected file not found")

    room.host_media_path = str(file_path)
    return {
        "selected": True,
        "fileName": file_path.name,
        "fileSize": file_path.stat().st_size,
        "mediaUrl": f"/api/rooms/{room_id}/host-media?v={now_ms()}",
    }


@app.api_route("/api/rooms/{room_id}/host-media", methods=["GET", "HEAD"])
async def stream_host_media(room_id: str) -> FileResponse:
    """Serve the Host's selected movie with HTTP 206 byte-range support (iOS & Mobile friendly)."""
    if not ROOM_ID_PATTERN.match(room_id):
        raise HTTPException(status_code=400, detail="Invalid room ID")
    room = rooms.get(room_id)
    if not room or not room.host_media_path:
        raise HTTPException(status_code=404, detail="No host media loaded for this room")

    file_path = Path(room.host_media_path)
    if not file_path.is_file():
        raise HTTPException(status_code=404, detail="Host movie file unavailable")

    guessed_type, _ = mimetypes.guess_type(str(file_path))
    media_type = guessed_type or "video/mp4"
    return FileResponse(path=file_path, media_type=media_type)


@app.get("/api/rooms/{room_id}")
async def get_room_info(room_id: str) -> dict[str, Any]:
    """Check whether a room currently exists and how many friends are inside."""
    if not ROOM_ID_PATTERN.match(room_id):
        raise HTTPException(status_code=400, detail="Invalid room ID format")
    room = rooms.get(room_id)
    if not room:
        return {"exists": False, "roomId": room_id, "participantCount": 0}
    return {
        "exists": True,
        "roomId": room_id,
        "participantCount": len(room.peers),
        "mode": room.mode,
    }


@app.get("/manifest.webmanifest")
async def serve_manifest() -> FileResponse:
    """Serve PWA Web App Manifest at root scope."""
    manifest_path = STATIC_DIR / "manifest.webmanifest"
    if not manifest_path.exists():
        raise HTTPException(status_code=404, detail="Manifest not found")
    return FileResponse(manifest_path, media_type="application/manifest+json")


@app.get("/sw.js")
async def serve_service_worker() -> FileResponse:
    """Serve PWA service worker from root scope with no-cache so updates apply immediately."""
    sw_path = STATIC_DIR / "sw.js"
    if not sw_path.exists():
        raise HTTPException(status_code=404, detail="Service worker not found")
    return FileResponse(
        sw_path,
        media_type="application/javascript",
        headers={"Cache-Control": "no-cache"},
    )


@app.get("/icon.svg")
async def serve_icon() -> FileResponse:
    """Serve vector app icon."""
    icon_path = STATIC_DIR / "icon.svg"
    if not icon_path.exists():
        raise HTTPException(status_code=404, detail="Icon not found")
    return FileResponse(icon_path, media_type="image/svg+xml")


@app.get("/")
@app.get("/room/{room_id}")
async def serve_spa(room_id: str | None = None) -> FileResponse:
    """Serve single-page frontend for root and direct room share links."""
    index_path = STATIC_DIR / "index.html"
    if not index_path.exists():
        raise HTTPException(status_code=404, detail="Frontend assets not found")
    return FileResponse(index_path, headers={"Cache-Control": "no-cache"})


def _sanitize_name(raw_name: Any) -> str:
    """Clean and bound display name."""
    cleaned = re.sub(r"\s+", " ", str(raw_name or "")).strip()
    return (cleaned or "Friend")[:24]


def _can_control_playback(room: Room, peer_id: str, action: str) -> bool:
    """Check if peer is permitted to control shared playback."""
    if peer_id == room.host_id:
        return True
    if action == "heartbeat":
        return False
    return room.allow_guest_control


async def _handle_message(room: Room, peer: Peer, msg: dict[str, Any]) -> None:
    """Dispatch an incoming WebSocket message from a room participant."""
    msg_type = msg.get("type")

    if msg_type == "ping":
        await peer.ws.send_json(
            {
                "type": "pong",
                "clientTime": msg.get("clientTime", 0),
                "serverTime": now_ms(),
            }
        )
        return

    if msg_type == "playback-event":
        action = str(msg.get("action", ""))
        if not _can_control_playback(room, peer.peer_id, action):
            return

        current_time = float(msg.get("currentTime", 0.0) or 0.0)
        is_playing = bool(msg.get("isPlaying", False))
        playback_rate = float(msg.get("playbackRate", 1.0) or 1.0)
        playback_rate = max(0.25, min(4.0, playback_rate))

        room.playback = {
            "isPlaying": is_playing,
            "currentTime": max(0.0, current_time),
            "playbackRate": playback_rate,
            "updatedAt": now_ms(),
        }

        await room.broadcast(
            {
                "type": "playback-sync",
                "action": action,
                "fromPeerId": peer.peer_id,
                "fromName": peer.name,
                "playback": room.playback,
            },
            exclude_peer_id=peer.peer_id,
        )
        return

    if msg_type == "mode-change":
        if peer.peer_id != room.host_id:
            return
        new_mode = str(msg.get("mode", "sync"))
        if new_mode not in ALLOWED_MODES:
            return
        room.mode = new_mode
        if "videoUrl" in msg:
            room.video_url = str(msg.get("videoUrl", ""))[:2000]
        if "streamActive" in msg:
            room.stream_active = bool(msg.get("streamActive", False))
        elif new_mode != "stream":
            room.stream_active = False

        await room.broadcast(
            {
                "type": "mode-changed",
                "mode": room.mode,
                "videoUrl": room.video_url,
                "streamActive": room.stream_active,
                "byName": peer.name,
            }
        )
        return

    if msg_type == "stream-status":
        if peer.peer_id != room.host_id:
            return
        room.stream_active = bool(msg.get("streamActive", False))
        await room.broadcast(
            {
                "type": "stream-status",
                "streamActive": room.stream_active,
                "hostId": room.host_id,
            },
            exclude_peer_id=peer.peer_id,
        )
        return

    if msg_type == "file-meta":
        file_name = str(msg.get("fileName", ""))[:180]
        file_size = max(0, int(msg.get("fileSize", 0) or 0))
        duration = max(0.0, float(msg.get("duration", 0.0) or 0.0))
        has_file = bool(msg.get("hasFile", False))

        peer.has_file = has_file
        peer.file_name = file_name
        peer.file_size = file_size

        if peer.peer_id == room.host_id:
            room.host_file_meta = (
                {"fileName": file_name, "fileSize": file_size, "duration": duration}
                if has_file
                else {}
            )

        await room.broadcast(
            {
                "type": "peer-updated",
                "peer": peer.to_public_dict(room.host_id),
                "hostFileMeta": room.host_file_meta,
            }
        )
        return

    if msg_type == "room-settings":
        if peer.peer_id != room.host_id:
            return
        if "allowGuestControl" in msg:
            room.allow_guest_control = bool(msg["allowGuestControl"])
        await room.broadcast(
            {
                "type": "room-settings",
                "allowGuestControl": room.allow_guest_control,
            }
        )
        return

    if msg_type == "transfer-host":
        if peer.peer_id != room.host_id:
            return
        target_id = str(msg.get("targetPeerId", ""))
        if target_id in room.peers and target_id != room.host_id:
            room.host_id = target_id
            room.stream_active = False
            target_peer = room.peers[target_id]
            await room.broadcast(
                {
                    "type": "host-changed",
                    "hostId": room.host_id,
                    "hostName": target_peer.name,
                }
            )
        return

    if msg_type == "mic-state":
        peer.mic_enabled = bool(msg.get("enabled", False))
        await room.broadcast(
            {
                "type": "peer-updated",
                "peer": peer.to_public_dict(room.host_id),
                "hostFileMeta": room.host_file_meta,
            }
        )
        return

    if msg_type == "chat":
        text = str(msg.get("text", "")).strip()
        if not text:
            return
        await room.broadcast(
            {
                "type": "chat",
                "id": uuid.uuid4().hex[:12],
                "peerId": peer.peer_id,
                "name": peer.name,
                "isHost": peer.peer_id == room.host_id,
                "text": text[:1000],
                "timestamp": now_ms(),
            }
        )
        return

    if msg_type == "dm":
        target_id = str(msg.get("targetPeerId", ""))
        text = str(msg.get("text", "")).strip()
        if not target_id or target_id == peer.peer_id or not text:
            return
        target_peer = room.peers.get(target_id)
        if not target_peer:
            return
        dm_payload = {
            "type": "dm",
            "id": uuid.uuid4().hex[:12],
            "fromPeerId": peer.peer_id,
            "fromName": peer.name,
            "targetPeerId": target_id,
            "targetName": target_peer.name,
            "text": text[:1000],
            "timestamp": now_ms(),
        }
        await room.send_to(target_id, dm_payload)
        await room.send_to(peer.peer_id, dm_payload)
        return

    if msg_type == "reaction":
        emoji = str(msg.get("emoji", ""))
        if emoji not in ALLOWED_EMOJIS:
            return
        await room.broadcast(
            {
                "type": "reaction",
                "peerId": peer.peer_id,
                "name": peer.name,
                "emoji": emoji,
                "timestamp": now_ms(),
            }
        )
        return

    if msg_type == "voice-pcm":
        pcm = msg.get("pcm")
        if not isinstance(pcm, str) or len(pcm) > 32768:
            return
        sample_rate = int(msg.get("sampleRate", 16000) or 16000)
        await room.broadcast(
            {
                "type": "voice-pcm",
                "fromPeerId": peer.peer_id,
                "fromName": peer.name,
                "sampleRate": max(8000, min(48000, sample_rate)),
                "pcm": pcm,
            },
            exclude_peer_id=peer.peer_id,
        )
        return

    if msg_type == "rtc-signal":
        target_id = str(msg.get("targetPeerId", ""))
        channel = str(msg.get("channel", "voice"))
        signal_type = str(msg.get("signalType", ""))
        if not target_id or channel not in {"voice", "stream"} or not signal_type:
            return
        await room.send_to(
            target_id,
            {
                "type": "rtc-signal",
                "fromPeerId": peer.peer_id,
                "fromName": peer.name,
                "channel": channel,
                "signalType": signal_type,
                "data": msg.get("data"),
            },
        )


async def _promote_next_host(room: Room, departed_host_id: str) -> None:
    """Promote the oldest remaining peer if the departed host did not reconnect."""
    if room.host_id != departed_host_id or departed_host_id in room.peers or not room.peers:
        return
    next_host = min(room.peers.values(), key=lambda p: p.joined_at)
    room.host_id = next_host.peer_id
    room.stream_active = False
    await room.broadcast(
        {
            "type": "host-changed",
            "hostId": room.host_id,
            "hostName": next_host.name,
        }
    )


def _schedule_host_failover(room: Room, departed_host_id: str) -> None:
    """Hold host role briefly so transient Wi-Fi/4G drops do not kill the stream."""
    room.cancel_host_grace()

    async def _grace_wait() -> None:
        try:
            await asyncio.sleep(HOST_FAILOVER_GRACE_SECONDS)
            await _promote_next_host(room, departed_host_id)
        except asyncio.CancelledError:
            return

    room.host_grace_task = asyncio.create_task(_grace_wait())


@app.websocket("/ws/{room_id}")
async def websocket_room(websocket: WebSocket, room_id: str) -> None:
    """WebSocket lifecycle for joining, syncing, signaling, and leaving a room."""
    if not ROOM_ID_PATTERN.match(room_id):
        await websocket.close(code=4000, reason="Invalid room ID")
        return

    await websocket.accept()
    room: Room | None = None
    peer: Peer | None = None
    explicit_leave = False

    try:
        join_msg = await websocket.receive_json()
        if join_msg.get("type") != "join":
            await websocket.close(code=4001, reason="Expected join handshake")
            return

        peer_id = str(join_msg.get("peerId") or uuid.uuid4().hex[:12])[:36]
        name = _sanitize_name(join_msg.get("name"))

        room = rooms.get(room_id)
        if room is None:
            room = Room(room_id=room_id, host_id=peer_id)
            rooms[room_id] = room

        if peer_id == room.host_id:
            room.cancel_host_grace()

        # If a peer reconnects with the same peerId, replace old handle cleanly.
        if peer_id in room.peers:
            try:
                await room.peers[peer_id].ws.close(code=4002, reason="Replaced by new session")
            except Exception:
                pass
            room.peers.pop(peer_id, None)

        peer = Peer(peer_id=peer_id, name=name, ws=websocket)
        room.peers[peer_id] = peer

        await websocket.send_json(
            {
                "type": "room-state",
                "selfPeerId": peer_id,
                "serverTime": now_ms(),
                "room": room.snapshot(),
            }
        )

        await room.broadcast(
            {
                "type": "peer-joined",
                "peer": peer.to_public_dict(room.host_id),
            },
            exclude_peer_id=peer_id,
        )

        while True:
            msg = await websocket.receive_json()
            if isinstance(msg, dict):
                if msg.get("type") == "leave":
                    explicit_leave = True
                    break
                try:
                    await _handle_message(room, peer, msg)
                except Exception:
                    # Isolate bad payloads so one message never kicks a participant out.
                    continue

    except WebSocketDisconnect:
        pass
    except Exception:
        pass
    finally:
        if room is not None and peer is not None:
            current = room.peers.get(peer.peer_id)
            if current is peer:
                room.peers.pop(peer.peer_id, None)
                if not room.peers:
                    room.cancel_host_grace()
                    rooms.pop(room.room_id, None)
                else:
                    await room.broadcast(
                        {
                            "type": "peer-left",
                            "peerId": peer.peer_id,
                            "name": peer.name,
                        }
                    )
                    if room.host_id == peer.peer_id:
                        if explicit_leave or HOST_FAILOVER_GRACE_SECONDS <= 0:
                            await _promote_next_host(room, peer.peer_id)
                        else:
                            _schedule_host_failover(room, peer.peer_id)


def _get_local_ip() -> str:
    """Best-effort LAN IPv4 address for local Wi-Fi testing."""
    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        sock.connect(("8.8.8.8", 80))
        return sock.getsockname()[0]
    except OSError:
        return "127.0.0.1"
    finally:
        sock.close()


if __name__ == "__main__":
    import uvicorn

    port = int(os.getenv("PORT", "8000"))
    local_ip = _get_local_ip()
    local_url = f"http://localhost:{port}"

    print("\n" + "=" * 54)
    print("  CineSync Watch Party is starting!")
    print(f"  Open on this PC:   {local_url}")
    if local_ip != "127.0.0.1":
        print(f"  Same Wi-Fi Phone:  http://{local_ip}:{port}")
    print("  (Note: Do NOT open http://0.0.0.0:8000 on Windows)")
    print("=" * 54 + "\n")

    if not os.getenv("RENDER") and os.getenv("CINESYNC_NO_BROWSER") != "1":
        threading.Timer(1.2, lambda: webbrowser.open(local_url)).start()

    uvicorn.run("server:app", host="0.0.0.0", port=port, reload=False)
