@echo off
title Fix Electron install
cd /d "%~dp0"

echo ========================================
echo  Fixing broken Electron install
echo ========================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js not found. Install LTS from https://nodejs.org
  pause
  exit /b 1
)

echo Node version:
node -v
echo.

echo [1/3] Removing broken electron folders...
if exist "node_modules\electron" rmdir /s /q "node_modules\electron"
if exist "node_modules\electron-builder" rmdir /s /q "node_modules\electron-builder"
if exist "%LOCALAPPDATA%\electron\Cache" (
  echo Clearing Electron cache...
  rmdir /s /q "%LOCALAPPDATA%\electron\Cache" 2>nul
)

echo [2/3] Reinstalling Electron (needs internet)...
set ELECTRON_GET_USE_PROXY=0
call npm install electron@33.2.1 --save-dev
if errorlevel 1 (
  echo.
  echo npm install electron failed.
  echo Try:  npm install electron@33.2.1 --save-dev --verbose
  pause
  exit /b 1
)

echo [3/3] Verifying electron binary...
call npx electron --version
if errorlevel 1 (
  echo Electron still broken.
  echo.
  echo Use START-BROWSER.bat instead - no Electron needed.
  pause
  exit /b 1
)

echo.
echo SUCCESS. Now run START-WINDOWS.bat or START-BROWSER.bat
pause
