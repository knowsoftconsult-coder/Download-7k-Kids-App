/**
 * 7k Kid Standalone – Electron main
 * Server runs IN-PROCESS (no spawn) so packaged .exe works under
 * "C:\Program Files\7k Kid Standalone\" without ENOENT.
 */
const { app, BrowserWindow, Menu, shell, dialog, session } = require('electron');
const path = require('path');
const http = require('http');
const os = require('os');

const IS_ADMIN_BUILD = require('fs').existsSync(require('path').join(__dirname, 'ADMIN-BUILD.flag'));
if (IS_ADMIN_BUILD) process.env.SEVENK_ADMIN_APP = '1';
const PORT = Number(process.env.PORT) || (IS_ADMIN_BUILD ? 3081 : 3080);
let mainWindow = null;

function lanIPs() {
  const out = [];
  const ifs = os.networkInterfaces();
  for (const name of Object.keys(ifs)) {
    for (const info of ifs[name] || []) {
      if (info.family === 'IPv4' && !info.internal) out.push(info.address);
    }
  }
  return out;
}

function waitReady(port, tries = 60) {
  return new Promise((resolve, reject) => {
    let n = 0;
    const tick = () => {
      n++;
      const req = http.get(
        { host: '127.0.0.1', port, path: '/api/standalone/info', timeout: 1000 },
        (res) => {
          res.resume();
          resolve();
        }
      );
      req.on('error', () => {
        if (n >= tries) reject(new Error('Local server did not start on port ' + port));
        else setTimeout(tick, 250);
      });
    };
    tick();
  });
}

function startServerInProcess() {
  // Set env before loading server module
  process.env.PORT = String(PORT);
  process.env.SEVENK_USER_DATA = app.getPath('userData');
  // __dirname is app root both in dev and inside app.asar when packaged
  process.env.SEVENK_ROOT = __dirname;

  // Prefer unpacked path when electron-builder uses asar
  try {
    require('./server/local-api.js');
  } catch (e) {
    console.error('Failed to start local server', e);
    dialog.showErrorBox(
      '7k Kid',
      'Could not start local server:\n' + (e && e.message ? e.message : String(e))
    );
    throw e;
  }
}

async function createWindow() {
  // Drop any stuck service worker / cache from older builds that freeze buttons
  try {
    const ses = session.defaultSession;
    await ses.clearStorageData();
    await ses.clearCache();
  } catch (e) {
    console.warn('session clear', e);
  }

  // Prefer root 7k icon for taskbar / window (icon.ico), then build/, then public/
  const fsIcon = require('fs');
  const iconCandidates = [
    path.join(__dirname, 'icon.ico'),
    path.join(__dirname, 'build', 'icon.ico'),
    path.join(__dirname, 'icon.png'),
    path.join(__dirname, 'public', 'icon-512.png'),
    path.join(__dirname, 'public', 'icon.ico'),
    path.join(__dirname, 'public', 'app-logo.png')
  ];
  let appIcon = path.join(__dirname, 'public', 'icon-512.png');
  for (const c of iconCandidates) {
    try {
      if (fsIcon.existsSync(c)) { appIcon = c; break; }
    } catch (e) {}
  }

  mainWindow = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 900,
    minHeight: 600,
    title: IS_ADMIN_BUILD ? '7k Kid Admin' : '7k Kid Standalone',
    icon: appIcon,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true
    },
    show: false
  });

  const url = 'http://127.0.0.1:' + PORT;
  mainWindow.once('ready-to-show', () => mainWindow.show());
  var extra = (process.env.SEVENK_ADMIN_APP === '1' ? 'admin=1&' : '') + 'v=standalone-fix';
  mainWindow.loadURL(url + (url.indexOf('?') >= 0 ? '&' : '?') + extra);

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  const ips = lanIPs();
  const lanLines = ips.length
    ? ips.map((ip) => 'http://' + ip + ':' + PORT).join('\n')
    : '(No Wi‑Fi IP found – connect this PC to Wi‑Fi)';

  Menu.setApplicationMenu(
    Menu.buildFromTemplate([
      {
        label: 'File',
        submenu: [
          { label: 'Reload', accelerator: 'CmdOrCtrl+R', click: () => mainWindow && mainWindow.reload() },
          { type: 'separator' },
          { role: 'quit' }
        ]
      },
      {
        label: 'Wi‑Fi Parent Link',
        submenu: [
          {
            label: 'Show parent connection URLs',
            click: () => {
              dialog.showMessageBox(mainWindow, {
                type: 'info',
                title: 'Parent / friend on same Wi‑Fi',
                message: 'On this PC the app is the HOST server.\n\nUp to 10 clients can join.\n\nParent phone or PC (same Wi‑Fi) should open:',
                detail: lanLines + '\n\nThen use Multi-Client panel → Join as Client.\nRegister as Parent; kid uses this PC.\nLink with the kid unique code in the app.'
              });
            }
          },
          {
            label: 'Open in browser',
            click: () => shell.openExternal('http://127.0.0.1:' + PORT)
          },
          {
            label: 'Connected clients (1–10)',
            click: async () => {
              try {
                const http = require('http');
                const data = await new Promise((resolve, reject) => {
                  http.get({ host: '127.0.0.1', port: PORT, path: '/api/clients/list', timeout: 3000 }, (res) => {
                    let b = '';
                    res.on('data', (c) => (b += c));
                    res.on('end', () => {
                      try { resolve(JSON.parse(b)); } catch (e) { reject(e); }
                    });
                  }).on('error', reject);
                });
                const lines = (data.clients || []).map((c) => {
                  if (c.online) return 'Client ' + c.slot + ': ONLINE — ' + (c.name || '') + (c.role ? ' (' + c.role + ')' : '');
                  return 'Client ' + c.slot + ': free';
                });
                dialog.showMessageBox(mainWindow, {
                  type: 'info',
                  title: 'Connected clients',
                  message: 'Join code: ' + (data.joinCode || '????') + '\nOnline: ' + (data.online || 0) + ' / 10',
                  detail: lines.join('\n')
                });
              } catch (e) {
                dialog.showMessageBox(mainWindow, {
                  type: 'warning',
                  title: 'Connected clients',
                  message: 'Could not read client list. Is the server running?',
                  detail: String(e && e.message ? e.message : e)
                });
              }
            }
          }
        ]
      },
      {
        label: 'View',
        submenu: [{ role: 'togglefullscreen' }, { role: 'toggleDevTools' }]
      }
    ])
  );

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(async () => {
  try {
    startServerInProcess();
    await waitReady(PORT);
  } catch (e) {
    dialog.showErrorBox('7k Kid', 'Server problem: ' + (e && e.message ? e.message : e));
  }
  createWindow().catch((e) => console.error(e));
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow().catch((e) => console.error(e));
});
