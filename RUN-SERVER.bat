@echo off
cd /d "%~dp0"
title 7k Kid Server - DO NOT CLOSE
echo Starting 7k Kid server...
echo When you see "Wi-Fi" lines, open browser to http://127.0.0.1:3080
echo.
node server\local-api.js
echo.
echo Server stopped.
pause
