export const APP_NAME = 'MyBrowser';
export const APP_VERSION = '1.0.0';
export const DEFAULT_SEARCH_ENGINE = 'https://www.google.com/search?q=';
export const DEFAULT_HOME_PAGE = 'https://www.google.com';
export const MAX_TABS = 100;
export const MAX_AGENT_ITERATIONS = 20;
export const CHAT_PANEL_WIDTH = 380;
export const SIDEBAR_COLLAPSED_WIDTH = 48;
export const SIDEBAR_EXPANDED_WIDTH = 240;

export const DEFAULT_SETTINGS = {
  aiModel: 'gpt-4o-mini',
  apiKey: '',
  searchEngine: 'google' as const,
  theme: 'dark' as const,
  glassIntensity: 60,
  tabLayout: {
    mode: 'horizontal' as const,
    verticalWidth: 240,
    collapsed: false,
  },
  accentColor: '#8b5cf6',
  shortcuts: {
    'new-tab': 'Ctrl+T',
    'close-tab': 'Ctrl+W',
    'reopen-tab': 'Ctrl+Shift+T',
    'focus-address': 'Ctrl+L',
    'toggle-ai': 'Ctrl+K',
    'new-conversation': 'Ctrl+Shift+K',
    'add-favorite': 'Ctrl+D',
    'toggle-favorites': 'Ctrl+B',
    'agent-mode': 'Ctrl+Shift+A',
  },
};

export const PRESET_SKILLS = [
  {
    name: '总结此页面',
    promptTemplate: '请用中文总结以下网页的核心内容，控制在200字以内：\n\n{{current_page_content}}',
    icon: 'FileText',
    color: '#3b82f6',
  },
  {
    name: '翻译为中文',
    promptTemplate: '请将以下内容翻译为中文：\n\n{{user_selection}}',
    icon: 'Languages',
    color: '#10b981',
  },
  {
    name: '提取要点',
    promptTemplate: '请从以下内容中提取关键要点，用列表形式呈现：\n\n{{user_selection}}',
    icon: 'ListChecks',
    color: '#f59e0b',
  },
  {
    name: '代码审查',
    promptTemplate: '请审查以下代码片段，指出潜在问题、安全漏洞和改进建议：\n\n```\n{{user_selection}}\n```',
    icon: 'Code',
    color: '#ef4444',
  },
  {
    name: '写作助手',
    promptTemplate: '请帮助我润色和改进以下文字，保持原意的同时让表达更流畅、专业：\n\n{{user_selection}}',
    icon: 'Pen',
    color: '#8b5cf6',
  },
];
