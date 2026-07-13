import { useState, useCallback } from 'react';
import { chat, type ChatOptions } from '../services/ai-service';
import type { ChatMessage } from '@shared/types';
import { useChatStore } from '../stores/useChatStore';

export function useAIChat() {
  const { messages, setMessages, addMessage, appendToLastMessage, setLoading } = useChatStore();
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(async (content: string, options: ChatOptions = {}) => {
    const userMsg: ChatMessage = { role: 'user', content };
    addMessage(userMsg);
    setLoading(true);
    setError(null);

    try {
      const result = await chat([...messages, userMsg], {
        ...options,
        stream: true,
      }, (chunk) => {
        appendToLastMessage(chunk);
      });

      addMessage({ role: 'assistant', content: result.content });
    } catch (e: any) {
      setError(e.message || '对话出错');
    } finally {
      setLoading(false);
    }
  }, [messages, addMessage, appendToLastMessage, setLoading]);

  const clearMessages = useCallback(() => {
    setMessages([]);
    setError(null);
  }, [setMessages]);

  return { sendMessage, clearMessages, messages, error, isLoading: useChatStore((s) => s.isLoading) };
}
