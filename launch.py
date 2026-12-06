"""One-click launcher for CineSync Watch Party (Server + Cloudflare HTTPS Tunnel + Auto-Open)."""

from __future__ import annotations

import json
import os
import re
import secrets
import shutil
import signal
import socket
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.request
import webbrowser
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
PUBLIC_URL_FILE = BASE_DIR / ".public_url"
HOST_KEY_FILE = BASE_DIR / ".host_key"
TUNNEL_REGEX = re.compile(r"https://[a-zA-Z0-9-]+\.trycloudflare\.com")


def find_free_port(start_port: int = 8000) -> int:
    """Pick port 8000 if free, otherwise next available port."""
    for port in range(start_port, start_port + 20):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            if s.connect_ex(("127.0.0.1", port)) != 0:
                return port
    return start_port


def find_cloudflared() -> str | None:
    """Locate cloudflared binary in PATH or standard Windows install paths."""
    found = shutil.which("cloudflared")
    if found:
        return found

    candidates = [
        Path(r"C:\Program Files (x86)\cloudflared\cloudflared.exe"),
        Path(r"C:\Program Files\cloudflared\cloudflared.exe"),
    ]
    local_app_data = os.getenv("LOCALAPPDATA", "")
    if local_app_data:
        winget_dir = Path(local_app_data) / "Microsoft" / "WinGet" / "Packages"
        if winget_dir.exists():
            candidates.extend(winget_dir.glob("Cloudflare.cloudflared*/**/cloudflared.exe"))

    for c in candidates:
        if c.exists():
            return str(c)
    return None


def wait_for_http_ok(url: str, timeout_sec: float = 20.0) -> bool:
    """Poll URL until it responds with HTTP 200."""
    deadline = time.time() + timeout_sec
    while time.time() < deadline:
        try:
            req = urllib.request.Request(url, method="GET")
            with urllib.request.urlopen(req, timeout=3) as resp:
                if resp.status == 200:
                    return True
        except Exception:
            pass
        time.sleep(0.5)
    return False


def clear_runtime_markers() -> None:
    """Remove stale .public_url and .host_key markers."""
    for marker in (PUBLIC_URL_FILE, HOST_KEY_FILE):
        try:
            if marker.exists():
                marker.unlink()
        except OSError:
            pass


def is_existing_cinesync_server(port: int = 8000) -> bool:
    """Return True if an up-to-date CineSync server is already healthy on port."""
    try:
        with urllib.request.urlopen(f"http://127.0.0.1:{port}/api/server-info", timeout=2) as resp:
            if resp.status != 200:
                return False
            data = json.loads(resp.read().decode("utf-8"))
            return "localHostPicker" in data
    except Exception:
        return False


def main() -> int:
    clear_runtime_markers()
    host_key = secrets.token_urlsafe(16)
    HOST_KEY_FILE.write_text(host_key, encoding="utf-8")
    reusing_existing = is_existing_cinesync_server(8000)
    port = 8000 if reusing_existing else find_free_port(8000)
    local_url = f"http://localhost:{port}"

    print("=" * 58)
    print("  CineSync Watch Party - Starting All-in-One App...")
    print("=" * 58)

    server_proc: subprocess.Popen[bytes] | None = None
    if not reusing_existing:
        env = os.environ.copy()
        env["PORT"] = str(port)
        env["CINESYNC_NO_BROWSER"] = "1"

        server_proc = subprocess.Popen(
            [sys.executable, "-m", "uvicorn", "server:app", "--host", "0.0.0.0", "--port", str(port)],
            cwd=str(BASE_DIR),
            env=env,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.STDOUT,
        )

        if not wait_for_http_ok(f"http://127.0.0.1:{port}/health", timeout_sec=15.0):
            print("ERROR: Local server failed to start.")
            server_proc.terminate()
            return 1

    print(f"[OK] Local server ready on port {port}")

    cloudflared_bin = find_cloudflared()
    tunnel_proc: subprocess.Popen[str] | None = None
    opened_browser = False

    def cleanup(*_args: object) -> None:
        clear_runtime_markers()
        if tunnel_proc and tunnel_proc.poll() is None:
            tunnel_proc.terminate()
        if server_proc and server_proc.poll() is None:
            server_proc.terminate()

    signal.signal(signal.SIGINT, lambda s, f: (cleanup(), sys.exit(0)))
    signal.signal(signal.SIGTERM, lambda s, f: (cleanup(), sys.exit(0)))

    try:
        if not cloudflared_bin:
            print("[!] cloudflared not found. Opening local mode instead.")
            print(f"    Open: {local_url}")
            if os.getenv("CINESYNC_NO_BROWSER") != "1":
                webbrowser.open(f"{local_url}/?hk={host_key}")
            if server_proc:
                server_proc.wait()
            else:
                while is_existing_cinesync_server(port):
                    time.sleep(2.0)
            return 0

        print("[..] Starting secure Public HTTPS Tunnel (Cloudflare)...")
        tunnel_proc = subprocess.Popen(
            [cloudflared_bin, "tunnel", "--url", f"http://127.0.0.1:{port}", "--no-autoupdate"],
            cwd=str(BASE_DIR),
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            text=True,
            encoding="utf-8",
            errors="replace",
        )

        def read_tunnel_output() -> None:
            nonlocal opened_browser
            assert tunnel_proc and tunnel_proc.stdout
            pending_url = ""
            for line in tunnel_proc.stdout:
                match = TUNNEL_REGEX.search(line)
                if match and not pending_url:
                    pending_url = match.group(0)

                if pending_url and "Registered tunnel connection" in line and not opened_browser:
                    # Wait for Cloudflare DNS propagation BEFORE querying Windows DNS
                    # so Windows Dnscache never caches a premature NXDOMAIN error.
                    time.sleep(3.5)
                    subprocess.run(
                        ["ipconfig", "/flushdns"],
                        stdout=subprocess.DEVNULL,
                        stderr=subprocess.DEVNULL,
                        check=False,
                    )
                    PUBLIC_URL_FILE.write_text(pending_url, encoding="utf-8")
                    wait_for_http_ok(f"{pending_url}/health", timeout_sec=15.0)
                    try:
                        subprocess.run(["clip"], input=pending_url, text=True, check=False)
                    except OSError:
                        pass
                    print("\n" + "=" * 58)
                    print("  CineSync is LIVE! Share this link with friends:")
                    print(f"  {pending_url}  (Copied to Clipboard!)")
                    print("=" * 58)
                    print("  Keep this window minimized while watching!")
                    print("  Close this window when you finish your movie.\n")
                    opened_browser = True
                    if os.getenv("CINESYNC_NO_BROWSER") != "1":
                        webbrowser.open(f"{pending_url}/?hk={host_key}")

        reader = threading.Thread(target=read_tunnel_output, daemon=True)
        reader.start()

        # Fallback to local URL if tunnel takes too long (e.g. offline)
        deadline = time.time() + 28.0
        while not opened_browser and time.time() < deadline:
            if tunnel_proc.poll() is not None:
                break
            time.sleep(0.3)

        if not opened_browser:
            print(f"[!] Tunnel slow/offline. Opening local link: {local_url}")
            opened_browser = True
            if os.getenv("CINESYNC_NO_BROWSER") != "1":
                webbrowser.open(f"{local_url}/?hk={host_key}")

        while (server_proc is None or server_proc.poll() is None) and tunnel_proc.poll() is None:
            time.sleep(1.0)
    except KeyboardInterrupt:
        pass
    finally:
        cleanup()

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
