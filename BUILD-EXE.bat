@echo off
setlocal EnableExtensions
title Build 7k Kid EXE
cd /d "%~dp0"

echo ========================================
echo  Build complete Windows installer (.exe)
echo  Standalone - works offline / local Wi-Fi
echo ========================================
echo.
echo Working folder:
echo   %cd%
echo.

echo Checking Node.js...
where node
if errorlevel 1 (
  echo.
  echo *** NODE.JS NOT FOUND IN THIS WINDOW ***
  echo Install Node 20 or 22 LTS from https://nodejs.org
  echo Tick "Add to PATH", then CLOSE this window and open a NEW CMD.
  echo.
  pause
  exit /b 1
)

echo.
node -v
npm -v
echo.

echo [1/4] npm install  (internet needed - may take a few minutes)
call npm install > build-log.txt 2>&1
type build-log.txt
if errorlevel 1 (
  echo.
  echo npm install FAILED. See build-log.txt
  pause
  exit /b 1
)

echo.
echo [2/4] Checking Electron binary...
if not exist "node_modules\electron\dist\electron.exe" (
  echo Electron.exe missing - reinstalling electron@33.2.1 ...
  call npm install electron@33.2.1 --save-dev >> build-log.txt 2>&1
)
if not exist "node_modules\electron\dist\electron.exe" (
  echo.
  echo *** Electron still missing ***
  echo Try START-BROWSER.bat to use the app without an exe.
  echo Or install Node 20 LTS and delete the node_modules folder, then run this again.
  pause
  exit /b 1
)
call npx electron --version

echo.
echo [3/4] electron-builder --win nsis  (creates dist\ ... Setup.exe)
call npx electron-builder --win nsis >> build-log.txt 2>&1
type build-log.txt
if errorlevel 1 (
  echo.
  echo BUILD FAILED. Scroll up or open build-log.txt
  pause
  exit /b 1
)

echo.
echo [4/4] Looking for installer...
if exist "dist\*.exe" (
  echo.
  echo SUCCESS - installer files:
  dir /b dist\*.exe
  echo.
  echo Full path: %cd%\dist
  explorer dist
) else (
  echo.
  echo No .exe found in dist. Full dist listing:
  if exist dist (dir /s dist) else (echo dist folder does not exist)
  echo See build-log.txt for errors.
)

echo.
pause
