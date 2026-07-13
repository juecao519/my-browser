const { app } = require('electron');
const path = require('path');
const { startApiServer } = require('./api-server.cjs');
const { initDatabase } = require('./database.cjs');
const { registerIpcHandlers } = require('./ipc-handlers.cjs');
const { createBrowserWindow } = require('./browser-window.cjs');
const { registerShortcuts, unregisterShortcuts } = require('./shortcuts.cjs');

let mainWindow = null;
let apiPort = 0;

app.whenReady().then(async () => {
  await initDatabase();
  apiPort = await startApiServer();
  registerIpcHandlers();
  console.log(`[MyBrowser] API server running on port ${apiPort}`);

  mainWindow = createBrowserWindow();

  const isDev = !app.isPackaged;
  mainWindow.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));

  mainWindow.webContents.on('did-finish-load', () => {
    registerShortcuts();
  });

  if (isDev) mainWindow.webContents.openDevTools({ mode: 'bottom' });

  mainWindow.on('closed', () => { mainWindow = null; });
});

app.on('will-quit', () => {
  unregisterShortcuts();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (!mainWindow) {
    mainWindow = createBrowserWindow();
    mainWindow.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  }
});

function getApiPort() { return apiPort; }
module.exports = { getApiPort };
