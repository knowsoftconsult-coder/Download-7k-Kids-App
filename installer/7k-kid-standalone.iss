; 7k Kid Standalone – Inno Setup script
; Other PCs install this .exe – no GitHub / no Railway
;
; BEFORE COMPILE:
;   1. cd C:\7k-kids-standalone
;   2. npx electron-builder --win dir
;   3. Confirm dist\win-unpacked\7k Kid Standalone.exe exists
;   4. Open this file in Inno Setup Compiler → Build → Compile
;
; OUTPUT: installer\Output\7kKidStandaloneSetup.exe

#define MyAppName      "7k Kid Standalone"
#define MyAppVersion   "1.0.0"
#define MyAppPublisher "7k Kid"
#define MyAppExeName   "7k Kid Standalone.exe"
#define SourceDir      "..\dist\win-unpacked"

[Setup]
AppId={{A7B3C9D1-7KID-4F2E-9A10-STANDALONE001}
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppPublisher={#MyAppPublisher}
DefaultDirName={autopf}\{#MyAppName}
DefaultGroupName={#MyAppName}
DisableProgramGroupPage=yes
OutputDir=Output
OutputBaseFilename=7kKidStandaloneSetup
Compression=lzma2
SolidCompression=yes
WizardStyle=modern
PrivilegesRequired=admin
ArchitecturesInstallIn64BitMode=x64compatible
UninstallDisplayIcon={app}\{#MyAppExeName}

[Languages]
Name: "english"; MessagesFile: "compiler:Default.isl"

[Tasks]
Name: "desktopicon"; Description: "Create a &desktop icon"; GroupDescription: "Additional icons:"; Flags: checkedonce

[Files]
Source: "{#SourceDir}\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{group}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"
Name: "{group}\Uninstall {#MyAppName}"; Filename: "{uninstallexe}"
Name: "{autodesktop}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"; Tasks: desktopicon

[Run]
Filename: "{app}\{#MyAppExeName}"; Description: "Launch 7k Kid"; Flags: nowait postinstall skipifsilent

[Code]
function InitializeSetup(): Boolean;
begin
  Result := True;
  if not DirExists(ExpandConstant('{#SourceDir}')) then
  begin
    MsgBox(
      'Source folder not found:' + #13#10 +
      ExpandConstant('{#SourceDir}') + #13#10#13#10 +
      'Run first in CMD:' + #13#10 +
      '  cd C:\7k-kids-standalone' + #13#10 +
      '  npx electron-builder --win dir' + #13#10#13#10 +
      'Then compile this script again.',
      mbError, MB_OK);
    Result := False;
  end;
end;
