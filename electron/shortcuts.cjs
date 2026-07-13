const { globalShortcut, BrowserWindow } = require('electron');

function registerShortcuts() {
  const win = BrowserWindow.getAllWindows()[0];
  if (!win) return;

  const shortcuts = [
    { key: 'CommandOrControl+T', action: () => win.webContents.send('shortcut:new-tab') },
    { key: 'CommandOrControl+W', action: () => win.webContents.send('shortcut:close-tab') },
    { key: 'CommandOrControl+Shift+T', action: () => win.webContents.send('shortcut:reopen-tab') },
    { key: 'CommandOrControl+L', action: () => win.webContents.send('shortcut:focus-address') },
    { key: 'CommandOrControl+K', action: () => win.webContents.send('shortcut:toggle-ai') },
    { key: 'CommandOrControl+Shift+K', action: () => win.webContents.send('shortcut:new-conversation') },
    { key: 'CommandOrControl+D', action: () => win.webContents.send('shortcut:add-favorite') },
    { key: 'CommandOrControl+B', action: () => win.webContents.send('shortcut:toggle-favorites') },
    { key: 'CommandOrControl+Shift+A', action: () => win.webContents.send('shortcut:agent-mode') },
    { key: 'CommandOrControl+Tab', action: () => win.webContents.send('shortcut:next-tab') },
  ];

  for (let i = 1; i <= 9; i++) {
    shortcuts.push({
      key: `CommandOrControl+${i}`,
      action: () => win.webContents.send('shortcut:select-tab', i - 1),
    });
  }

  for (const s of shortcuts) {
    globalShortcut.register(s.key, s.action);
  }

  console.log(`[MyBrowser] Registered ${shortcuts.length} global shortcuts`);
}

function unregisterShortcuts() {
  globalShortcut.unregisterAll();
}

module.exports = { registerShortcuts, unregisterShortcuts };
