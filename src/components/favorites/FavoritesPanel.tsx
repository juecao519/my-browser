import { Bookmark, ExternalLink, Trash2, Sparkles } from 'lucide-react';

export function FavoritesPanel() {
  const favorites: any[] = []; // TODO: load from DB

  return (
    <div className="side-panel">
      <div className="side-panel-header">
        <span className="side-panel-title">
          <Bookmark size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
          收藏
        </span>
      </div>
      <div style={{ flex: 1, overflow: 'auto', padding: 12 }}>
        {favorites.length === 0 ? (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 40, fontSize: 13 }}>
            <Sparkles size={32} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
            <p>暂无收藏</p>
            <p style={{ fontSize: 12, marginTop: 4 }}>点击地址栏星标收藏当前页面</p>
          </div>
        ) : (
          favorites.map(f => (
            <div key={f.id} style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid var(--border)', marginBottom: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 13, fontWeight: 500 }}>{f.title}</span>
                <button className="nav-btn" style={{ width: 24, height: 24 }}><Trash2 size={12} /></button>
              </div>
              {f.url && <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{f.url}</div>}
              {f.aiSummary && <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4, padding: 6, background: 'var(--bg-glass)', borderRadius: 6 }}>{f.aiSummary}</div>}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
