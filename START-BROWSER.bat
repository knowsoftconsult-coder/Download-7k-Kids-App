@echo off
setlocal EnableExtensions
title 7k Kid - Browser Mode
cd /d "%~dp0"

echo ========================================
echo  7k Kid Standalone - Browser Mode
echo  Folder: %cd%
echo ========================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js is not installed or not on PATH.
  echo Install Node 20 or 22 LTS from https://nodejs.org
  echo Then CLOSE this window, open a NEW one, and run again.
  echo.
  pause
  exit /b 1
)

echo Node found:
node -v
npm -v
echo.

if not exist "server\local-api.js" (
  echo [ERROR] server\local-api.js not found.
  echo Unzip 7k-kids-standalone.zip fully into this folder.
  echo.
  pause
  exit /b 1
)

if not exist "node_modules\socket.io" (
  echo Installing dependencies first time - needs internet...
  call npm install --omit=dev
  if errorlevel 1 (
    echo [ERROR] npm install failed.
    echo Check your internet connection and try again.
    echo.
    pause
    exit /b 1
  )
)

echo.
echo Starting local server on port 3080...
echo A second window will open for the server - KEEP IT OPEN.
echo.

start "7k-Kid-Server" cmd /k "cd /d "%~dp0" && node server\local-api.js"

echo Waiting 3 seconds for server to start...
ping -n 4 127.0.0.1 >nul

echo Opening browser at http://127.0.0.1:3080
start "" "http://127.0.0.1:3080"

echo.
echo ========================================
echo  SUCCESS
echo  Browser should open the app.
echo  Keep the black "7k-Kid-Server" window open.
echo  Close that server window to stop the app.
echo ========================================
echo.
echo If the browser page fails to load, look at the
echo server window for red error messages.
echo.
pause
