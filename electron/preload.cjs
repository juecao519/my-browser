const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  platform: process.platform,
  versions: {
    node: process.versions.node,
    chrome: process.versions.chrome,
    electron: process.versions.electron,
  },

  // Tab operations
  createTab: (data) => ipcRenderer.invoke('tab:create', data),
  closeTab: (id) => ipcRenderer.invoke('tab:close', id),
  activateTab: (id) => ipcRenderer.invoke('tab:activate', id),
  navigateTab: (id, url) => ipcRenderer.invoke('tab:navigate', id, url),
  goBack: (id) => ipcRenderer.invoke('tab:go-back', id),
  goForward: (id) => ipcRenderer.invoke('tab:go-forward', id),
  refreshTab: (id) => ipcRenderer.invoke('tab:refresh', id),
  pinTab: (id, pinned) => ipcRenderer.invoke('tab:pin', id, pinned),
  getTabs: () => ipcRenderer.invoke('tab:get-all'),
  getActiveTab: () => ipcRenderer.invoke('tab:get-active'),

  // Favorites
  addFavorite: (data) => ipcRenderer.invoke('favorite:add', data),
  getFavorites: () => ipcRenderer.invoke('favorite:get-all'),
  deleteFavorite: (id) => ipcRenderer.invoke('favorite:delete', id),
  generateSummary: (id) => ipcRenderer.invoke('favorite:generate-summary', id),

  // AI
  sendChatMessage: (messages, options) => ipcRenderer.invoke('ai:chat', messages, options),
  onChatStream: (callback) => {
    const handler = (_, chunk) => callback(chunk);
    ipcRenderer.on('ai:chat-stream', handler);
    return () => ipcRenderer.removeListener('ai:chat-stream', handler);
  },

  // Agent
  executeAgentTask: (task) => ipcRenderer.invoke('agent:execute', task),
  cancelAgentTask: () => ipcRenderer.invoke('agent:cancel'),
  onAgentStatus: (callback) => {
    const handler = (_, status) => callback(status);
    ipcRenderer.on('agent:status', handler);
    return () => ipcRenderer.removeListener('agent:status', handler);
  },

  // WebView
  getCurrentPageContent: (tabId) => ipcRenderer.invoke('webview:get-content', tabId),
  getCurrentPageSelection: (tabId) => ipcRenderer.invoke('webview:get-selection', tabId),

  // Settings
  getSettings: () => ipcRenderer.invoke('settings:get-all'),
  setSettings: (settings) => ipcRenderer.invoke('settings:set', settings),

  // Shortcuts listener
  onShortcut: (channel, callback) => {
    ipcRenderer.on(channel, (_, data) => callback(data));
    return () => ipcRenderer.removeAllListeners(channel);
  },
});
