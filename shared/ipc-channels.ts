export const IPC_CHANNELS = {
  // Tab operations
  TAB_CREATE: 'tab:create',
  TAB_CLOSE: 'tab:close',
  TAB_ACTIVATE: 'tab:activate',
  TAB_NAVIGATE: 'tab:navigate',
  TAB_GO_BACK: 'tab:go-back',
  TAB_GO_FORWARD: 'tab:go-forward',
  TAB_REFRESH: 'tab:refresh',
  TAB_GET_ALL: 'tab:get-all',
  TAB_GET_ACTIVE: 'tab:get-active',
  TAB_PIN: 'tab:pin',
  TAB_GROUP: 'tab:group',
  TAB_REORDER: 'tab:reorder',

  // Tab Group operations
  TAB_GROUP_CREATE: 'tab-group:create',
  TAB_GROUP_UPDATE: 'tab-group:update',
  TAB_GROUP_DELETE: 'tab-group:delete',
  TAB_GROUP_GET_ALL: 'tab-group:get-all',

  // History
  HISTORY_GET: 'history:get',
  HISTORY_SEARCH: 'history:search',
  HISTORY_CLEAR: 'history:clear',
  HISTORY_ADD: 'history:add',

  // Favorites
  FAVORITE_CREATE: 'favorite:create',
  FAVORITE_GET_ALL: 'favorite:get-all',
  FAVORITE_UPDATE: 'favorite:update',
  FAVORITE_DELETE: 'favorite:delete',
  FAVORITE_GENERATE_SUMMARY: 'favorite:generate-summary',

  // Conversations
  CONVERSATION_CREATE: 'conversation:create',
  CONVERSATION_GET_ALL: 'conversation:get-all',
  CONVERSATION_DELETE: 'conversation:delete',
  MESSAGE_ADD: 'message:add',
  MESSAGE_GET_ALL: 'message:get-all',

  // Skills
  SKILL_CREATE: 'skill:create',
  SKILL_GET_ALL: 'skill:get-all',
  SKILL_UPDATE: 'skill:update',
  SKILL_DELETE: 'skill:delete',

  // Settings
  SETTINGS_GET: 'settings:get',
  SETTINGS_SET: 'settings:set',
  SETTINGS_GET_ALL: 'settings:get-all',

  // AI
  AI_CHAT: 'ai:chat',
  AI_CHAT_STREAM: 'ai:chat-stream',

  // Agent
  AGENT_EXECUTE: 'agent:execute',
  AGENT_CANCEL: 'agent:cancel',
  AGENT_STATUS: 'agent:status',

  // App
  APP_GET_INFO: 'app:get-info',

  // WebView Integration
  WEBVIEW_GET_URL: 'webview:get-url',
  WEBVIEW_GET_TITLE: 'webview:get-title',
  WEBVIEW_EXECUTE_JS: 'webview:execute-js',
  WEBVIEW_GET_SELECTION: 'webview:get-selection',
  WEBVIEW_GET_CONTENT: 'webview:get-content',
} as const;
