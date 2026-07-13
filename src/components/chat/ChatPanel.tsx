import { useState, useRef, useEffect } from 'react';
import { Bot, Send, Plus, MessageSquare, X, Loader2 } from 'lucide-react';
import { v4 as uuid } from 'uuid';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'tool';
  content: string;
}

export function ChatPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversations, setConversations] = useState<{ id: string; title: string }[]>([{ id: 'default', title: '新对话' }]);
  const [activeConv, setActiveConv] = useState('default');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMsg: ChatMessage = { id: uuid(), role: 'user', content: input.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    // Simulate AI response (replace with real API call)
    setTimeout(() => {
      const aiMsg: ChatMessage = {
        id: uuid(), role: 'assistant',
        content: `你好！我是 MyBrowser AI 助手。你想了解关于 "${input.trim()}" 的什么信息？\n\n我可以帮你：\n- 搜索互联网获取实时信息\n- 阅读当前网页内容\n- 总结、翻译、提取要点\n- 执行自动化任务`,
      };
      setMessages(prev => [...prev, aiMsg]);
      setLoading(false);
    }, 500);
  };

  return (
    <div className="side-panel">
      <div className="side-panel-header">
        <span className="side-panel-title">
          <Bot size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
          AI 对话
        </span>
        <button
          className="nav-btn"
          style={{ width: 24, height: 24 }}
          onClick={() => {
            const id = uuid();
            setConversations(prev => [...prev, { id, title: '新对话' }]);
            setActiveConv(id);
            setMessages([]);
          }}
          title="新建对话"
        >
          <Plus size={14} />
        </button>
      </div>

      {/* Conversation list */}
      <div style={{ padding: '4px 8px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 4, overflowX: 'auto' }}>
        {conversations.map(c => (
          <button
            key={c.id}
            onClick={() => setActiveConv(c.id)}
            style={{
              padding: '3px 8px', fontSize: 11, border: '1px solid var(--border)',
              borderRadius: 12, background: c.id === activeConv ? 'var(--accent-bg)' : 'var(--bg-glass)',
              color: c.id === activeConv ? 'var(--accent-light)' : 'var(--text-muted)',
              cursor: 'pointer', whiteSpace: 'nowrap',
            }}
          >
            <MessageSquare size={10} style={{ marginRight: 3, verticalAlign: 'middle' }} />
            {c.title}
          </button>
        ))}
      </div>

      <div className="chat-messages">
        {messages.length === 0 && (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 40, fontSize: 13 }}>
            <Bot size={32} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
            <p>输入消息开始 AI 对话</p>
            <p style={{ fontSize: 12, marginTop: 8 }}>支持联网搜索、页面读取、文件生成等能力</p>
          </div>
        )}
        {messages.map(m => (
          <div key={m.id} className={`chat-message chat-message--${m.role}`}>
            {m.content}
          </div>
        ))}
        {loading && (
          <div className="chat-message chat-message--assistant" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Loader2 size={14} className="spin" /> 思考中...
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        <textarea
          className="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
          placeholder="输入消息... (Shift+Enter 换行)"
          rows={2}
        />
        <button
          className="nav-btn"
          onClick={handleSend}
          disabled={loading || !input.trim()}
          title="发送"
          style={{ background: 'var(--accent)', color: '#fff', borderRadius: 8, width: 32, height: 32 }}
        >
          <Send size={14} />
        </button>
      </div>
    </div>
  );
}
