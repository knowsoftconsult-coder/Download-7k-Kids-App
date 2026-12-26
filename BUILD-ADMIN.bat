@echo off
title Build 7k Kid Admin installer
cd /d "%~dp0"
echo Building ADMIN installer (different name, so it can sit beside the user app)...
call npm install
call npx electron-builder --win nsis --config package-admin.json
echo.
echo Installer: dist-admin\7k-Kid-Admin-Setup-1.0.0.exe
echo User app stays "7k Kid". Admin app is "7k Kid Admin" on port 3081.
pause
