interface AISummaryProps {
  summary: string;
  loading?: boolean;
}

export function AISummary({ summary, loading }: AISummaryProps) {
  return (
    <div style={{
      fontSize: 11, color: 'var(--text-secondary)',
      padding: 6, background: 'var(--bg-glass)', borderRadius: 6,
      lineHeight: 1.4, marginTop: 4,
    }}>
      <span style={{ fontWeight: 600, color: 'var(--accent-light)' }}>
        {loading ? 'AI 生成中...' : 'AI 概述'}
      </span>
      {!loading && <p style={{ margin: '2px 0 0' }}>{summary}</p>}
    </div>
  );
}
