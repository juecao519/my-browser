import type { ChatMessage, ToolDefinition, ToolCall } from '@shared/types';

const API_BASE = 'http://127.0.0.1:54765';

export interface ChatOptions {
  model?: string;
  temperature?: number;
  maxTokens?: number;
  tools?: ToolDefinition[];
  stream?: boolean;
}

export interface ChatResponse {
  content: string;
  toolCalls?: ToolCall[];
}

async function getApiBase(): Promise<string> {
  return API_BASE;
}

export async function chat(
  messages: ChatMessage[],
  options: ChatOptions = {},
  onStream?: (chunk: string) => void
): Promise<ChatResponse> {
  const base = await getApiBase();

  // Build the system prompt with context
  const systemMsg: ChatMessage = {
    role: 'system',
    content: `You are MyBrowser AI, a helpful browser-integrated AI assistant.
Current date: ${new Date().toISOString().slice(0, 10)}

You can help users with:
- Answering questions using your knowledge
- Searching the web for real-time information
- Reading and analyzing web page content
- Summarizing, translating, and extracting key points
- Generating files (code, markdown, CSV, etc.)
- Executing multi-step tasks

When using tools, always explain what you're doing.`,
  };

  const fullMessages = [systemMsg, ...messages];

  try {
    const response = await fetch(`${base}/api/ai/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: fullMessages,
        options,
      }),
    });

    if (!response.ok) {
      throw new Error(`AI chat failed: ${response.status}`);
    }

    // Simulated streaming fallback
    if (onStream) {
      const data = await response.json();
      const text = data.content || data.response || JSON.stringify(data);
      const words = text.split(' ');
      for (let i = 0; i < words.length; i++) {
        onStream(words[i] + (i < words.length - 1 ? ' ' : ''));
        await new Promise(r => setTimeout(r, 30));
      }
      return { content: text };
    }

    const data = await response.json();
    return {
      content: data.content || data.response || JSON.stringify(data),
      toolCalls: data.toolCalls,
    };
  } catch (e: any) {
    console.error('[AI Service] Error:', e);
    // Fallback: return mock response for demo
    const fallback = `你好！我是 MyBrowser AI。由于后端 AI 服务暂未连接，这是模拟回复。

关于你的问题，我可以帮你：
1. 🔍 **搜索互联网** — 获取实时信息
2. 📄 **读取当前页面** — 分析网页内容
3. ✍️ **生成文件** — 创建文档、代码等
4. 🤖 **执行自动化任务** — 多步骤工作流

请在设置面板中配置 AI API 端点以启用真实对话能力。`;
    return { content: fallback };
  }
}

export async function generateSummary(text: string): Promise<string> {
  const result = await chat([
    { role: 'user', content: `请用简短的中文总结以下内容（50字以内）：\n\n${text.slice(0, 2000)}` },
  ], { temperature: 0.3 });
  return result.content;
}
