import { Settings, X, Monitor, Palette, Keyboard, Database } from 'lucide-react';

export function SettingsPanel() {
  return (
    <div className="side-panel">
      <div className="side-panel-header">
        <span className="side-panel-title">
          <Settings size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
          设置
        </span>
      </div>
      <div style={{ flex: 1, overflow: 'auto', padding: 14 }}>
        {/* AI Model */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>AI 模型</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <select style={{ padding: '8px 10px', border: '1px solid var(--border)', borderRadius: 8, background: 'var(--bg-card)', color: 'var(--text-primary)', fontSize: 13 }}>
              <option>gpt-4o-mini</option>
              <option>gpt-4o</option>
              <option>gpt-4.1</option>
              <option>自定义 (OpenAI 兼容)</option>
            </select>
            <input type="password" placeholder="API Key" style={{ padding: '8px 10px', border: '1px solid var(--border)', borderRadius: 8, background: 'var(--bg-card)', color: 'var(--text-primary)', fontSize: 13 }} />
            <input type="text" placeholder="自定义 API 端点 (可选)" style={{ padding: '8px 10px', border: '1px solid var(--border)', borderRadius: 8, background: 'var(--bg-card)', color: 'var(--text-primary)', fontSize: 13 }} />
          </div>
        </div>

        {/* Appearance */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>外观</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <select style={{ padding: '8px 10px', border: '1px solid var(--border)', borderRadius: 8, background: 'var(--bg-card)', color: 'var(--text-primary)', fontSize: 13 }}>
              <option>深色主题</option>
              <option>浅色主题</option>
              <option>跟随系统</option>
            </select>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 12, color: 'var(--text-secondary)', minWidth: 60 }}>毛玻璃强度</span>
              <input type="range" min="0" max="100" defaultValue="60" style={{ flex: 1 }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 12, color: 'var(--text-secondary)', minWidth: 60 }}>标签栏布局</span>
              <select style={{ flex: 1, padding: '6px 8px', border: '1px solid var(--border)', borderRadius: 8, background: 'var(--bg-card)', color: 'var(--text-primary)', fontSize: 12 }}>
                <option>水平 (顶部)</option>
                <option>垂直 (左侧)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Shortcuts */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>快捷键</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12, color: 'var(--text-secondary)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}><span>新建标签页</span><span style={{ color: 'var(--text-muted)' }}>Ctrl+T</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}><span>关闭标签页</span><span style={{ color: 'var(--text-muted)' }}>Ctrl+W</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}><span>聚焦地址栏</span><span style={{ color: 'var(--text-muted)' }}>Ctrl+L</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}><span>打开 AI 面板</span><span style={{ color: 'var(--text-muted)' }}>Ctrl+K</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}><span>收藏页面</span><span style={{ color: 'var(--text-muted)' }}>Ctrl+D</span></div>
          </div>
        </div>

        {/* Data */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>数据管理</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button style={{ flex: 1, padding: '8px 12px', border: '1px solid var(--border)', borderRadius: 8, background: 'var(--bg-card)', color: 'var(--text-secondary)', fontSize: 12, cursor: 'pointer' }}>导入 Chrome 数据</button>
            <button style={{ flex: 1, padding: '8px 12px', border: '1px solid var(--border)', borderRadius: 8, background: 'var(--bg-card)', color: 'var(--text-secondary)', fontSize: 12, cursor: 'pointer' }}>导出为 JSON</button>
          </div>
        </div>
      </div>
    </div>
  );
}
