"""Automated tests for CineSync Watch Party FastAPI + WebSocket server."""

from __future__ import annotations

import base64
import hashlib
import hmac
import json
import os
import sys
import time
import unittest
from pathlib import Path

from fastapi.testclient import TestClient

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

import server  # noqa: E402


class CineSyncServerTests(unittest.TestCase):
    def setUp(self) -> None:
        server.rooms.clear()
        self.client = TestClient(server.app)

    def tearDown(self) -> None:
        server.rooms.clear()

    def test_health_and_spa_routes(self) -> None:
        health = self.client.get("/health")
        self.assertEqual(health.status_code, 200)
        self.assertEqual(health.json()["status"], "ok")

        root = self.client.get("/")
        self.assertEqual(root.status_code, 200)
        self.assertIn("CineSync", root.text)

        room_page = self.client.get("/room/friday-movie")
        self.assertEqual(room_page.status_code, 200)
        self.assertIn("CineSync", room_page.text)

        ice = self.client.get("/api/ice-config")
        self.assertEqual(ice.status_code, 200)
        self.assertTrue(len(ice.json()["iceServers"]) >= 1)

        manifest = self.client.get("/manifest.webmanifest")
        self.assertEqual(manifest.status_code, 200)
        self.assertEqual(manifest.json()["short_name"], "CineSync")

        sw = self.client.get("/sw.js")
        self.assertEqual(sw.status_code, 200)
        self.assertIn("cinesync-shell", sw.text)

        icon = self.client.get("/icon.svg")
        self.assertEqual(icon.status_code, 200)

        srv_info = self.client.get("/api/server-info")
        self.assertEqual(srv_info.status_code, 200)
        self.assertIn("lanIp", srv_info.json())
        self.assertIn("port", srv_info.json())

    def test_room_join_sync_chat_and_host_transfer(self) -> None:
        with self.client.websocket_connect("/ws/test-room") as ws_host:
            ws_host.send_json({"type": "join", "peerId": "host-1", "name": "Karthik"})
            host_state = ws_host.receive_json()
            self.assertEqual(host_state["type"], "room-state")
            self.assertEqual(host_state["room"]["hostId"], "host-1")

            with self.client.websocket_connect("/ws/test-room") as ws_guest:
                ws_guest.send_json({"type": "join", "peerId": "guest-1", "name": "Priya"})
                guest_state = ws_guest.receive_json()
                self.assertEqual(guest_state["type"], "room-state")
                self.assertEqual(len(guest_state["room"]["peers"]), 2)

                joined_notice = ws_host.receive_json()
                self.assertEqual(joined_notice["type"], "peer-joined")
                self.assertEqual(joined_notice["peer"]["name"], "Priya")

                # Guest playback event ignored when allow_guest_control is False
                ws_guest.send_json(
                    {
                        "type": "playback-event",
                        "action": "play",
                        "currentTime": 42.5,
                        "isPlaying": True,
                        "playbackRate": 1.0,
                    }
                )

                # Host playback event broadcasts to guest
                ws_host.send_json(
                    {
                        "type": "playback-event",
                        "action": "play",
                        "currentTime": 120.0,
                        "isPlaying": True,
                        "playbackRate": 1.0,
                    }
                )
                sync_msg = ws_guest.receive_json()
                self.assertEqual(sync_msg["type"], "playback-sync")
                self.assertEqual(sync_msg["playback"]["currentTime"], 120.0)
                self.assertTrue(sync_msg["playback"]["isPlaying"])

                # Host switches to Live Stream mode
                ws_host.send_json(
                    {"type": "mode-change", "mode": "stream", "streamActive": True}
                )
                self.assertEqual(ws_host.receive_json()["type"], "mode-changed")
                guest_mode = ws_guest.receive_json()
                self.assertEqual(guest_mode["mode"], "stream")
                self.assertTrue(guest_mode["streamActive"])

                # WebRTC signaling relay (voice + stream)
                ws_guest.send_json(
                    {
                        "type": "rtc-signal",
                        "targetPeerId": "host-1",
                        "channel": "voice",
                        "signalType": "offer",
                        "data": {"sdp": "dummy"},
                    }
                )
                relayed = ws_host.receive_json()
                self.assertEqual(relayed["type"], "rtc-signal")
                self.assertEqual(relayed["fromPeerId"], "guest-1")
                self.assertEqual(relayed["channel"], "voice")

                # Chat message broadcast
                ws_guest.send_json({"type": "chat", "text": "Mass scene da!"})
                self.assertEqual(ws_host.receive_json()["text"], "Mass scene da!")
                self.assertEqual(ws_guest.receive_json()["text"], "Mass scene da!")

                # WebSocket voice PCM fallback relay (broadcast to others, not self)
                ws_guest.send_json({"type": "voice-pcm", "sampleRate": 16000, "pcm": "AAAA"})
                voice_relayed = ws_host.receive_json()
                self.assertEqual(voice_relayed["type"], "voice-pcm")
                self.assertEqual(voice_relayed["fromPeerId"], "guest-1")
                self.assertEqual(voice_relayed["pcm"], "AAAA")

                # Private 1-on-1 DM stays strictly between sender and recipient
                with self.client.websocket_connect("/ws/test-room") as ws_third:
                    ws_third.send_json({"type": "join", "peerId": "guest-2", "name": "Arjun"})
                    ws_third.receive_json()  # room-state
                    ws_host.receive_json()   # peer-joined
                    ws_guest.receive_json()  # peer-joined

                    ws_guest.send_json({"type": "dm", "targetPeerId": "host-1", "text": "Secret hi!"})
                    dm_to_host = ws_host.receive_json()
                    dm_echo_guest = ws_guest.receive_json()
                    self.assertEqual(dm_to_host["type"], "dm")
                    self.assertEqual(dm_to_host["text"], "Secret hi!")
                    self.assertEqual(dm_echo_guest["targetPeerId"], "host-1")

                ws_host.receive_json()   # peer-left for guest-2
                ws_guest.receive_json()  # peer-left for guest-2

            # Guest disconnected; host receives peer-left
            left_msg = ws_host.receive_json()
            self.assertEqual(left_msg["type"], "peer-left")
            self.assertEqual(left_msg["peerId"], "guest-1")

        # Room cleaned up after last peer disconnects
        info = self.client.get("/api/rooms/test-room").json()
        self.assertFalse(info["exists"])

    def test_host_media_auth_and_byte_range_streaming(self) -> None:
        # Unauthorized without valid host key
        resp = self.client.post("/api/rooms/media-room/pick-host-media", headers={"X-Host-Key": "wrong"})
        self.assertEqual(resp.status_code, 403)

        # Range request on a room with host_media_path set
        sample_file = ROOT_DIR / "static" / "icon.svg"
        server.rooms["media-room"] = server.Room(
            room_id="media-room",
            host_id="h1",
            host_media_path=str(sample_file),
        )
        ranged = self.client.get(
            "/api/rooms/media-room/host-media",
            headers={"Range": "bytes=0-15"},
        )
        self.assertEqual(ranged.status_code, 206)
        self.assertEqual(len(ranged.content), 16)

    def test_automatic_host_failover_on_disconnect(self) -> None:
        orig_grace = server.HOST_FAILOVER_GRACE_SECONDS
        server.HOST_FAILOVER_GRACE_SECONDS = 0.05
        try:
            with self.client.websocket_connect("/ws/failover-room") as ws_host:
                ws_host.send_json({"type": "join", "peerId": "p1", "name": "HostUser"})
                ws_host.receive_json()

                with self.client.websocket_connect("/ws/failover-room") as ws_guest:
                    ws_guest.send_json({"type": "join", "peerId": "p2", "name": "NextHost"})
                    ws_guest.receive_json()
                    ws_host.receive_json()  # peer-joined

                    # Host drops while guest stays connected; failover occurs after grace period
                    ws_host.close()
                    peer_left = ws_guest.receive_json()
                    self.assertEqual(peer_left["type"], "peer-left")
                    time.sleep(0.1)
                    host_changed = ws_guest.receive_json()
                    self.assertEqual(host_changed["type"], "host-changed")
                    self.assertEqual(host_changed["hostId"], "p2")
        finally:
            server.HOST_FAILOVER_GRACE_SECONDS = orig_grace

    def test_host_grace_period_preserves_host_on_quick_reconnect(self) -> None:
        orig_grace = server.HOST_FAILOVER_GRACE_SECONDS
        server.HOST_FAILOVER_GRACE_SECONDS = 0.5
        try:
            with self.client.websocket_connect("/ws/grace-room") as ws_host:
                ws_host.send_json({"type": "join", "peerId": "p1", "name": "HostUser"})
                ws_host.receive_json()

                with self.client.websocket_connect("/ws/grace-room") as ws_guest:
                    ws_guest.send_json({"type": "join", "peerId": "p2", "name": "Guest"})
                    ws_guest.receive_json()
                    ws_host.receive_json()  # peer-joined

                    # Brief drop & reconnect within grace period preserves p1 as host
                    ws_host.close()
                    self.assertEqual(ws_guest.receive_json()["type"], "peer-left")

                    with self.client.websocket_connect("/ws/grace-room") as ws_host_back:
                        ws_host_back.send_json({"type": "join", "peerId": "p1", "name": "HostUser"})
                        rejoined_state = ws_host_back.receive_json()
                        self.assertEqual(rejoined_state["room"]["hostId"], "p1")
                        self.assertEqual(ws_guest.receive_json()["type"], "peer-joined")
        finally:
            server.HOST_FAILOVER_GRACE_SECONDS = orig_grace

    def test_livekit_token_disabled_and_hs256_jwt(self) -> None:
        # Disabled by default when env vars are unset
        prev = {k: os.environ.pop(k, None) for k in ("LIVEKIT_URL", "LIVEKIT_API_KEY", "LIVEKIT_API_SECRET")}
        try:
            disabled = self.client.post(
                "/api/livekit/token",
                json={"roomId": "sfu-room", "peerId": "u1", "name": "Sedhu"},
            )
            self.assertEqual(disabled.status_code, 200)
            self.assertFalse(disabled.json()["enabled"])

            os.environ["LIVEKIT_URL"] = "wss://example.livekit.cloud"
            os.environ["LIVEKIT_API_KEY"] = "APIkey123"
            os.environ["LIVEKIT_API_SECRET"] = "SecretKey456"

            enabled = self.client.post(
                "/api/livekit/token",
                json={"roomId": "sfu-room", "peerId": "u1", "name": "Sedhu"},
            )
            self.assertEqual(enabled.status_code, 200)
            body = enabled.json()
            self.assertTrue(body["enabled"])
            self.assertEqual(body["url"], "wss://example.livekit.cloud")

            parts = body["token"].split(".")
            self.assertEqual(len(parts), 3)
            signing_input = f"{parts[0]}.{parts[1]}".encode("ascii")
            expected_sig = base64.urlsafe_b64encode(
                hmac.new(b"SecretKey456", signing_input, hashlib.sha256).digest()
            ).rstrip(b"=").decode("ascii")
            self.assertEqual(parts[2], expected_sig)

            padded_payload = parts[1] + "=" * (-len(parts[1]) % 4)
            claims = json.loads(base64.urlsafe_b64decode(padded_payload).decode("utf-8"))
            self.assertEqual(claims["iss"], "APIkey123")
            self.assertEqual(claims["sub"], "u1")
            self.assertEqual(claims["video"]["room"], "sfu-room")
            self.assertTrue(claims["video"]["roomJoin"])
            self.assertTrue(claims["video"]["canPublish"])
        finally:
            for k, v in prev.items():
                if v is None:
                    os.environ.pop(k, None)
                else:
                    os.environ[k] = v


if __name__ == "__main__":
    unittest.main()
