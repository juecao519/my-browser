import { useState } from 'react';
import { useTabsStore } from '../../stores/useTabsStore';
import { ChevronDown, ChevronRight, GripVertical, Palette } from 'lucide-react';
import type { TabGroup } from '@shared/types';

interface TabGroupProps {
  group: TabGroup;
  children?: React.ReactNode;
}

export function TabGroupView({ group, children }: TabGroupProps) {
  const [collapsed, setCollapsed] = useState(group.isCollapsed);
  const { updateGroup, removeGroup } = useTabsStore();

  const colors = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899'];

  return (
    <div className="tab-group" style={{ marginBottom: 2 }}>
      <div
        className="tab-group-header"
        onClick={() => { setCollapsed(!collapsed); updateGroup(group.id, { isCollapsed: !collapsed }); }}
        style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '4px 8px', cursor: 'pointer',
          color: 'var(--text-muted)', fontSize: 11, fontWeight: 600,
        }}
        onContextMenu={(e) => {
          e.preventDefault();
          // TODO: show context menu (rename, change color, delete)
        }}
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronDown size={12} />}
        <span style={{
          width: 8, height: 8, borderRadius: '50%', background: group.color, flexShrink: 0,
        }} />
        <span style={{ flex: 1 }}>{group.name}</span>
        <span style={{ fontSize: 10, opacity: 0.5 }}>{React.Children.count(children)}</span>
      </div>
      {!collapsed && children}
      <div style={{ display: 'flex', gap: 2, padding: '2px 8px' }}>
        {colors.map(c => (
          <button
            key={c}
            onClick={() => updateGroup(group.id, { color: c })}
            style={{
              width: 12, height: 12, borderRadius: '50%', border: 'none',
              background: c, cursor: 'pointer', opacity: group.color === c ? 1 : 0.4,
            }}
          />
        ))}
      </div>
    </div>
  );
}
