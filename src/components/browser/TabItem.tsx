import { forwardRef } from 'react';
import type { TabData } from '@shared/types';
import { X, Loader2, Volume2 } from 'lucide-react';

interface TabItemProps {
  tab: TabData;
  isActive: boolean;
  onSelect: () => void;
  onClose: () => void;
  style?: React.CSSProperties;
  onContextMenu?: (e: React.MouseEvent) => void;
  onDragStart?: (e: React.DragEvent) => void;
}

export const TabItem = forwardRef<HTMLDivElement, TabItemProps>(
  ({ tab, isActive, onSelect, onClose, style, onContextMenu, onDragStart }, ref) => {
    return (
      <div
        ref={ref}
        className={`tab-item ${isActive ? 'tab-item--active' : ''} ${tab.isPinned ? 'tab-item--pinned' : ''}`}
        onClick={onSelect}
        onContextMenu={onContextMenu}
        onDragStart={onDragStart}
        draggable
        style={style}
        data-tab-id={tab.id}
      >
        {tab.isLoading ? (
          <Loader2 size={12} className="tab-loading" />
        ) : tab.favicon ? (
          <img src={tab.favicon} className="tab-favicon" alt="" />
        ) : null}
        {!tab.isPinned && (
          <>
            <span className="tab-title">{tab.title || '新标签页'}</span>
            {tab.isPlaying && <Volume2 size={10} style={{ flexShrink: 0, color: 'var(--green)' }} />}
          </>
        )}
        <button className="tab-close" onClick={(e) => { e.stopPropagation(); onClose(); }}>
          <X size={12} />
        </button>
      </div>
    );
  }
);

TabItem.displayName = 'TabItem';
