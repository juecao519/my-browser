import { useRef, useCallback, useEffect } from 'react';
import { useTabsStore } from '../../stores/useTabsStore';
import { DndContext, closestCenter, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, horizontalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { X, Loader2, GripVertical } from 'lucide-react';
import { v4 as uuid } from 'uuid';

function SortableTab({ tab }: { tab: any }) {
  const { removeTab, setActiveTab, activeTabId } = useTabsStore();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: tab.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`tab-item ${tab.id === activeTabId ? 'tab-item--active' : ''} ${tab.isPinned ? 'tab-item--pinned' : ''}`}
      onClick={() => setActiveTab(tab.id)}
      onMouseDown={(e) => e.button === 1 && removeTab(tab.id)}
    >
      {tab.isLoading ? (
        <Loader2 size={12} className="tab-loading" />
      ) : tab.favicon ? (
        <img src={tab.favicon} className="tab-favicon" alt="" />
      ) : null}
      {!tab.isPinned && (
        <span className="tab-title">{tab.title || '新标签页'}</span>
      )}
      <button className="tab-close" onClick={(e) => { e.stopPropagation(); removeTab(tab.id); }}>
        <X size={12} />
      </button>
    </div>
  );
}

export function TabBar() {
  const { tabs, activeTabId, reorderTabs, removeTab } = useTabsStore();
  const tabBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeTabId && tabBarRef.current) {
      const el = tabBarRef.current.querySelector(`[data-tab-id="${activeTabId}"]`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeTabId]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIdx = tabs.findIndex(t => t.id === active.id);
      const newIdx = tabs.findIndex(t => t.id === over.id);
      if (oldIdx >= 0 && newIdx >= 0) reorderTabs(oldIdx, newIdx);
    }
  };

  return (
    <div className="tab-bar" ref={tabBarRef}>
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={tabs.map(t => t.id)} strategy={horizontalListSortingStrategy}>
          {tabs.map(tab => (
            <div key={tab.id} data-tab-id={tab.id}>
              <SortableTab tab={tab} />
            </div>
          ))}
        </SortableContext>
      </DndContext>
      <button
        className="tab-item"
        style={{ maxWidth: 36, justifyContent: 'center' }}
        onClick={() => {
          const id = uuid();
          useTabsStore.getState().addTab({
            id,
            url: 'about:blank',
            title: '新标签页',
            groupId: null,
            orderIndex: tabs.length,
            isPinned: false,
            isLoading: false,
            canGoBack: false,
            canGoForward: false,
            favicon: '',
            createdAt: new Date().toISOString(),
          });
        }}
        title="新建标签页 (Ctrl+T)"
      >
        <span style={{ fontSize: 18, lineHeight: 1 }}>+</span>
      </button>
    </div>
  );
}
