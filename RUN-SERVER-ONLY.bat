@echo off
cd /d "%~dp0"
echo Starting 7k Kid host server only (no Electron window)...
echo Open http://127.0.0.1:3080 in a browser on this PC or LAN.
where node >nul 2>nul
if errorlevel 1 (
  echo Install Node.js from https://nodejs.org
  pause
  exit /b 1
)
if not exist node_modules\socket.io call npm install
set PORT=3080
node server/local-api.js
pause
