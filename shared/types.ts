// ===== Shared Types for MyBrowser =====

export interface TabData {
  id: string;
  url: string;
  title: string;
  groupId: string | null;
  orderIndex: number;
  isPinned: boolean;
  isLoading: boolean;
  canGoBack: boolean;
  canGoForward: boolean;
  favicon: string;
  createdAt: string;
}

export interface TabGroup {
  id: string;
  name: string;
  color: string;
  isCollapsed: boolean;
  createdAt: string;
}

export interface HistoryEntry {
  id: string;
  url: string;
  title: string;
  visitedAt: string;
}

export interface Favorite {
  id: string;
  type: 'link' | 'snippet' | 'conversation';
  url?: string;
  title: string;
  content?: string;
  aiSummary?: string;
  parentId?: string | null;
  color?: string;
  orderIndex: number;
  createdAt: string;
  updatedAt: string;
}

export interface Conversation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  role: 'system' | 'user' | 'assistant' | 'tool';
  content: string;
  toolCalls?: ToolCall[];
  toolCallId?: string;
  metadata?: Record<string, any>;
  createdAt: string;
}

export interface ToolCall {
  id: string;
  type: 'function';
  function: {
    name: string;
    arguments: string;
  };
}

export interface Skill {
  id: string;
  name: string;
  promptTemplate: string;
  icon: string;
  color: string;
  createdAt: string;
}

export interface Setting {
  key: string;
  value: string;
}

export interface TabLayout {
  mode: 'horizontal' | 'vertical';
  verticalWidth: number;
  collapsed: boolean;
}

export interface AppSettings {
  aiModel: string;
  apiKey: string;
  searchEngine: 'google' | 'bing' | 'duckduckgo';
  theme: 'light' | 'dark' | 'system';
  glassIntensity: number;
  tabLayout: TabLayout;
  accentColor: string;
  shortcuts: Record<string, string>;
}

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant' | 'tool';
  content: string;
  toolCalls?: ToolCall[];
  toolCallId?: string;
}

export interface ToolDefinition {
  name: string;
  description: string;
  parameters: Record<string, any>;
}

export interface TaskPlan {
  goal: string;
  steps: PlanStep[];
  estimatedComplexity: 'low' | 'medium' | 'high';
}

export interface PlanStep {
  id: number;
  description: string;
  tool: string;
  parameters: Record<string, any>;
  dependsOn?: number[];
}

export interface TaskResult {
  success: boolean;
  summary: string;
  details: any[];
  error?: string;
}
