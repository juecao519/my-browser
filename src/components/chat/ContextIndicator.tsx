interface ContextIndicatorProps {
  currentUrl?: string;
  currentTitle?: string;
  selection?: string;
}

export function ContextIndicator({ currentUrl, currentTitle, selection }: ContextIndicatorProps) {
  if (!currentUrl && !selection) return null;
  return (
    <div style={{
      padding: '6px 12px', fontSize: 11, color: 'var(--text-muted)',
      background: 'var(--bg-glass)', borderBottom: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column', gap: 2,
    }}>
      {currentUrl && (
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          📄 {currentTitle || currentUrl}
        </span>
      )}
      {selection && (
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          ✂️ {selection.slice(0, 80)}...
        </span>
      )}
    </div>
  );
}
