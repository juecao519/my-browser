import type { ChatMessage } from '@shared/types';

interface MessageItemProps {
  message: ChatMessage;
  onCopy?: () => void;
}

export function MessageItem({ message, onCopy }: MessageItemProps) {
  return (
    <div className={`chat-message chat-message--${message.role}`}>
      <div className="message-content" style={{ fontSize: 13, lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
        {message.content}
      </div>
      {onCopy && (
        <button
          onClick={onCopy}
          style={{ fontSize: 11, color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', marginTop: 4 }}
        >
          复制
        </button>
      )}
    </div>
  );
}
