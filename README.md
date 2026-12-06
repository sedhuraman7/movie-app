# 🍿 CineSync — ₹0 Hybrid Watch Party App

Watch movies together with friends across **Mobile & Desktop PC** with:
- **🎬 Local File Sync (100% Original 1080p/4K Quality)** — Zero upload, zero quality loss, auto drift sync + `.srt`/`.vtt` subtitles.
- **📡 Live P2P Stream (`captureStream` & Screen/Tab Share)** — Host streams directly to friends via WebRTC (friends don't have to download).
- **🌐 Direct Video URL Sync** — Sync `.mp4` / `.webm` links.
- **🎙️ Live WebRTC Voice Chat + Auto-Ducking** — Movie volume automatically lowers when a friend speaks.
- **💬 Live Chat & Floating Emoji Reactions**.

---

## Local-la Run Panrathu Epdi? (Testing on PC / Wi-Fi)

```bash
python server.py
```
App open aagum: `http://localhost:8000`

*(Same Wi-Fi-la irukura mobile-la test panna `http://<your-pc-ip>:8000` use pannalam — mic/screen share HTTPS illana localhost-la mattum thaan full-aa work aagum; friends different location-la iruntha keela irukura ₹0 Render deploy pannunga!)*

---

## ₹0 Free Live Deployment (No Credit Card Required!)

1. Indha folder-ah oru **GitHub repository**-la push pannunga.
2. [Render.com](https://render.com) la free account create pannunga (GitHub login, card theva illa).
3. **New + -> Blueprint** (or **Web Service**) select panni unga GitHub repo connect pannunga.
4. `render.yaml` automatic-aa detect aagum (`plan: free`) -> **Deploy** click pannunga!
5. Unga app `https://cinesync-xxxx.onrender.com` nu HTTPS link-oda live aagidum.
6. Link-ah friends-ku WhatsApp-la share panni enjoy pannunga! 🍿

*(Optional: Strict mobile 4G / college Wi-Fi networks-la voice/stream P2P connect aagala na, Metered.ca free TURN account create panni Render Environment Variables-la `TURN_URLS`, `TURN_USERNAME`, `TURN_CREDENTIAL` set pannalam — or app Settings ⚙️ la direct-aa enter pannalam.)*
