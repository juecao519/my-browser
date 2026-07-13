import type { ChatMessage } from '@shared/types';

interface MessageListProps {
  messages: ChatMessage[];
  loading?: boolean;
}

export function MessageList({ messages, loading }: MessageListProps) {
  return (
    <div className="chat-messages" style={{ flex: 1, overflowY: 'auto', padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
      {messages.length === 0 && !loading && (
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 40, fontSize: 13 }}>
          <p>输入消息开始对话</p>
        </div>
      )}
      {messages.map((m, i) => (
        <MessageItem key={i} message={m} />
      ))}
      {loading && (
        <div className="chat-message chat-message--assistant" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
          <span className="spin" style={{ display: 'inline-block', width: 12, height: 12, border: '2px solid var(--border)', borderTopColor: 'var(--accent)', borderRadius: '50%' }} />
          思考中...
        </div>
      )}
    </div>
  );
}

function MessageItem({ message }: { message: ChatMessage }) {
  return (
    <div className={`chat-message chat-message--${message.role}`}>
      {message.content}
    </div>
  );
}
