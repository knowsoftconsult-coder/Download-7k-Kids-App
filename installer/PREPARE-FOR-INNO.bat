@echo off
cd /d "%~dp0\.."
echo Creating dist\win-unpacked ...
call npx electron-builder --win dir
if errorlevel 1 (
  echo Failed. Run npm install first.
  pause
  exit /b 1
)
echo.
echo Next: open Inno Setup and compile installer\7k-kid-standalone.iss
explorer dist\win-unpacked
pause
