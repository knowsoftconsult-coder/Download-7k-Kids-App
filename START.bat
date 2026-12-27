@echo off
cd /d "%~dp0"
echo ========================================
echo  7k Kid Multi-Client (Host + Clients 1-10)
echo ========================================
where node >nul 2>nul
if errorlevel 1 (
  echo ERROR: Node.js is not installed.
  echo Download LTS from https://nodejs.org and install, then re-run.
  pause
  exit /b 1
)
if not exist node_modules\socket.io (
  echo First run: installing dependencies...
  call npm install
)
echo Starting host server + window...
call npm start
pause
