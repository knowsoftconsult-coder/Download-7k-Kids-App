@echo off
title 7k Kid Standalone
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Install Node.js LTS from https://nodejs.org then run again.
  pause
  exit /b 1
)

if not exist "node_modules\socket.io" (
  echo Installing dependencies (internet needed once)...
  call npm install
  if errorlevel 1 (
    echo npm install failed.
    pause
    exit /b 1
  )
)

if not exist "node_modules\electron\dist\electron.exe" (
  echo.
  echo Electron binary missing or broken.
  echo.
  echo Recommended: use START-BROWSER.bat  (no Electron, still full local app + Wi-Fi)
  echo Or run: FIX-ELECTRON.bat
  echo.
  set /p CHOICE=Type B for browser mode, or F to fix Electron: 
  if /i "%CHOICE%"=="B" (
    call START-BROWSER.bat
    exit /b 0
  )
  if /i "%CHOICE%"=="F" (
    call FIX-ELECTRON.bat
    exit /b 0
  )
  call START-BROWSER.bat
  exit /b 0
)

echo Starting 7k Kid Standalone window...
call npx electron .
if errorlevel 1 (
  echo Electron failed - opening browser mode instead...
  call START-BROWSER.bat
)
