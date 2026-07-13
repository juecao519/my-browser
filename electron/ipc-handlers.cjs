const { ipcMain } = require('electron');

function registerIpcHandlers() {
  // App info
  ipcMain.handle('app:get-info', () => ({
    name: 'MyBrowser',
    version: '1.0.0',
    platform: process.platform,
  }));

  // Tab operations are handled through the renderer/webview directly
  ipcMain.handle('tab:get-all', () => []);
  ipcMain.handle('tab:get-active', () => null);

  // WebView content extraction
  ipcMain.handle('webview:get-content', async (event, tabId) => {
    const win = require('electron').BrowserWindow.fromWebContents(event.sender);
    if (!win) return '';
    try {
      const result = await win.webContents.executeJavaScript(`
        (function() {
          const article = document.querySelector('article');
          if (article) return article.innerText.slice(0, 8000);
          const main = document.querySelector('main');
          if (main) return main.innerText.slice(0, 8000);
          return document.body.innerText.slice(0, 8000);
        })()
      `);
      return result;
    } catch { return ''; }
  });

  ipcMain.handle('webview:get-selection', async (event) => {
    const win = require('electron').BrowserWindow.fromWebContents(event.sender);
    if (!win) return '';
    try {
      return await win.webContents.executeJavaScript('window.getSelection().toString()');
    } catch { return ''; }
  });

  console.log('[MyBrowser] IPC handlers registered');
}

module.exports = { registerIpcHandlers };
