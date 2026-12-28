@echo off
setlocal
cd /d "%~dp0"
echo ============================================
echo  7k Kid - Build Windows installer (NSIS)
echo ============================================
echo.

where node >nul 2>&1
if errorlevel 1 (
  echo Node.js not found. Install Node 20 LTS from https://nodejs.org
  echo Tick "Add to PATH", then open a NEW CMD and run this again.
  pause
  exit /b 1
)

echo Node:
node -v
npm -v
echo.

echo [1/3] npm install ...
call npm install
if errorlevel 1 (
  echo npm install FAILED
  pause
  exit /b 1
)

echo.
echo [2/3] electron-builder --win nsis ...
if not exist icon.ico if exist build\icon.ico copy /Y build\icon.ico icon.ico >nul
call npx electron-builder --win nsis
if errorlevel 1 (
  echo.
  echo BUILD FAILED - scroll up for errors
  pause
  exit /b 1
)

echo.
echo [3/3] Installer output:
if exist "dist\*.exe" (
  dir /b dist\*.exe
  echo.
  echo Full folder: %cd%\dist
  explorer dist
) else (
  echo No .exe in dist\ - listing dist:
  if exist dist (dir /s dist) else echo dist missing
)

echo.
pause
