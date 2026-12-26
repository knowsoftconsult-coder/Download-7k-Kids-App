@echo off
title 7k Kid ADMIN
cd /d "%~dp0"
echo Starting full admin app (all features + unlock code generator)...
set SEVENK_ADMIN_APP=1
start "" "http://127.0.0.1:3080/?admin=1"
if exist node_modules\electron\dist\electron.exe (
  node -e "process.env.SEVENK_ADMIN_APP='1'; require('./server/local-api.js')" 
) else (
  echo Run: npm install
  echo Then open http://127.0.0.1:3080/?admin=1
  node server\local-api.js
)
