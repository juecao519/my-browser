import type { Favorite } from '@shared/types';
import { ExternalLink, Trash2, Star } from 'lucide-react';

interface FavoriteItemProps {
  favorite: Favorite;
  onDelete: (id: string) => void;
  onClick?: (f: Favorite) => void;
}

export function FavoriteItem({ favorite, onDelete, onClick }: FavoriteItemProps) {
  return (
    <div
      style={{
        padding: '8px 10px', borderRadius: 8, border: '1px solid var(--border)',
        marginBottom: 6, cursor: onClick ? 'pointer' : 'default',
        background: favorite.color ? `${favorite.color}10` : undefined,
      }}
      onClick={() => onClick?.(favorite)}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 6 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Star size={10} style={{ flexShrink: 0, color: favorite.color || 'var(--yellow)' }} />
            <span style={{ fontSize: 13, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {favorite.title}
            </span>
          </div>
          {favorite.url && (
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {favorite.url}
            </div>
          )}
          {favorite.aiSummary && (
            <div style={{
              fontSize: 11, color: 'var(--text-secondary)', marginTop: 4,
              padding: 4, background: 'var(--bg-glass)', borderRadius: 4,
              lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
            }}>
              {favorite.aiSummary}
            </div>
          )}
        </div>
        <button className="nav-btn" style={{ width: 22, height: 22 }} onClick={(e) => { e.stopPropagation(); onDelete(favorite.id); }}>
          <Trash2 size={11} />
        </button>
      </div>
    </div>
  );
}
