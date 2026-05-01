const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 840,
    minWidth: 900,
    minHeight: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webviewTag: true,
    },
    title: 'Mini Navegador',
  });

  win.loadFile('index.html');
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

ipcMain.handle('normalize-url', (_event, input) => {
  const text = (input || '').trim();
  if (!text) return 'https://duckduckgo.com';

  const hasProtocol = /^https?:\/\//i.test(text);
  if (hasProtocol) return text;

  const looksLikeDomain = /^[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(text);
  if (looksLikeDomain) return `https://${text}`;

  return `https://duckduckgo.com/?q=${encodeURIComponent(text)}`;
});
