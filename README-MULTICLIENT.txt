============================================================
7k Kid STANDALONE — Multi-Client (Client 1 … Client 10)
============================================================

WHAT THIS BUILD ADDS
  A) Server-side client slots 1–10 + join/leave/heartbeat/kick APIs + Socket events
  B) Client "Join host" UI + all /api traffic forced to the host when joined
  C) Connected Clients panel on the host (UI + Electron menu)

ARCHITECTURE
  • HOST = this PC running START.bat (Electron + local server on port 3080)
  • HOST holds all data in userData/data/local-db.json
  • Up to 10 other devices join as Client 1 … Client 10 on the same Wi-Fi
  • Clients exchange data only through the host (server)

------------------------------------------------------------
QUICK START (HOST PC)
------------------------------------------------------------
1. Install Node.js LTS: https://nodejs.org
2. Unzip this folder
3. Double-click START.bat
4. Wait for first-time npm install (internet once)
5. App window opens. Top-right: Multi-Client panel
   - Shows 4-digit JOIN CODE
   - Shows Wi-Fi link (e.g. http://192.168.x.x:3080)
   - Lists Client 1–10 slots

------------------------------------------------------------
JOIN FROM ANOTHER DEVICE (CLIENT)
------------------------------------------------------------
1. Same Wi-Fi as the host PC
2. Open the host Wi-Fi link in Chrome/Edge (phone or PC)
3. Multi-Client panel (top-right):
   - Host address is often pre-filled if you used the link
   - Enter the 4-digit join code from the host
   - Tap "Join as Client"
4. Badge shows Client N — you are now a client of the host server
5. Register/login as Parent or Kid as usual; data lives on the host

------------------------------------------------------------
HOST CONTROLS
------------------------------------------------------------
• Multi-Client panel: see who is online, Kick a client, New join code
• Electron menu: Wi-Fi Parent Link → Connected clients (1–10)
• Menu → Show parent connection URLs

------------------------------------------------------------
API (for reference)
------------------------------------------------------------
GET  /api/standalone/info     — LAN URLs, joinCode, clients
GET  /api/clients/list        — slots 1–10
POST /api/clients/join        — { joinCode, name, role } → Client N
POST /api/clients/leave       — { clientToken }
POST /api/clients/heartbeat   — keep slot alive
POST /api/clients/kick        — { slot }
POST /api/clients/new-code    — rotate join code

Socket.IO path /quiz-socket:
  client:join | client:leave | client:heartbeat | client:list
  client:assigned | clients:list | client:kicked | state:push | state:update

------------------------------------------------------------
SERVER ONLY (no Electron)
------------------------------------------------------------
  RUN-SERVER-ONLY.bat
  Then browse http://127.0.0.1:3080

------------------------------------------------------------
NOTES
------------------------------------------------------------
• Ignore any .exe / .apk from the original GitHub repo — use this source.
• Internet is only needed once for npm install / Electron download.
• Keep the host PC on and the app running while clients are connected.
• Demo logins (after first start):
    admin  / Admin123!
    parent / Parent123!
    kid    / Kid12345!
