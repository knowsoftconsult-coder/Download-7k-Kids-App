HOW TO BUILD THE WINDOWS INSTALLER (.exe)
========================================

You need:
  - Windows PC
  - Node.js 20 LTS (https://nodejs.org)  — tick "Add to PATH" when installing
  - Internet for the first npm install

Steps (CMD):
  1. Unzip this folder, e.g. to  C:\7k-kids-standalone
  2. Open CMD and run:

       cd C:\7k-kids-standalone
       npm install
       npx electron-builder --win nsis

  OR double-click:  BUILD-EXE.bat

Output:
  dist\7k-Kid-1.1.9-Setup.exe

Then:
  - Uninstall any old "7k Kid" from Windows Settings → Apps
  - Run the new Setup.exe
  - Desktop shortcut "7k Kid" will appear

If build fails:
  - Open build-log.txt (created by BUILD-EXE.bat)
  - Make sure icon.ico exists in this folder and in build\
  - Delete node_modules and run npm install again
  - Use Node 20 LTS, not odd versions

Browser-only (no exe):
  START-BROWSER.bat
