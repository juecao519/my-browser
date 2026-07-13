import { useState, useCallback } from 'react';
import { TabBar } from './components/browser/TabBar';
import { AddressBar } from './components/browser/AddressBar';
import { WebView } from './components/browser/WebView';
import { ChatPanel } from './components/chat/ChatPanel';
import { FavoritesPanel } from './components/favorites/FavoritesPanel';
import { SkillsPanel } from './components/skills/SkillsPanel';
import { SettingsPanel } from './components/settings/SettingsPanel';
import { useTabsStore } from './stores/useTabsStore';
import { Bot, Bookmark, Puzzle, Settings } from 'lucide-react';

type SidePanel = 'chat' | 'favorites' | 'skills' | 'settings' | null;

export default function App() {
  const [sidePanel, setSidePanel] = useState<SidePanel>('chat');
  const tabsStore = useTabsStore();
  const activeTab = tabsStore.tabs.find(t => t.id === tabsStore.activeTabId) || null;

  const togglePanel = useCallback((panel: SidePanel) => {
    setSidePanel(prev => prev === panel ? null : panel);
  }, []);

  const tabLayout = 'horizontal'; // TODO: read from settings

  return (
    <div className={`app-layout ${tabLayout === 'vertical' ? 'app-layout--vertical' : ''}`}>
      {/* Title Bar */}
      <div className="title-bar">
        <span style={{ color: 'var(--text-muted)', fontSize: 12, marginLeft: 8 }}>
          MyBrowser
        </span>
      </div>

      {/* Tab Bar */}
      <TabBar />

      {/* Address Bar + Side Panel Toggle */}
      <AddressBar />

      {/* Main Content Area */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* WebView Container */}
        <div className="webview-container">
          {activeTab ? (
            <WebView tabId={activeTab.id} url={activeTab.url} />
          ) : (
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              height: '100%', color: 'var(--text-muted)', gap: 12
            }}>
              <h2 style={{ color: 'var(--text-heading)', fontSize: 20, margin: 0 }}>MyBrowser</h2>
              <p>在地址栏输入网址或使用 Ctrl+T 新建标签页</p>
            </div>
          )}
        </div>

        {/* Side Panel */}
        {sidePanel === 'chat' && <ChatPanel />}
        {sidePanel === 'favorites' && <FavoritesPanel />}
        {sidePanel === 'skills' && <SkillsPanel />}
        {sidePanel === 'settings' && <SettingsPanel />}
      </div>

      {/* Bottom Bar — Quick Toggle */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 2,
        padding: '0 8px', height: 32,
        background: 'var(--bg-app)', borderTop: '1px solid var(--border)',
        flexShrink: 0,
      }}>
        <button className="nav-btn" onClick={() => togglePanel('chat')} title="AI 对话">
          <Bot size={16} />
        </button>
        <button className="nav-btn" onClick={() => togglePanel('favorites')} title="收藏">
          <Bookmark size={16} />
        </button>
        <button className="nav-btn" onClick={() => togglePanel('skills')} title="妙招">
          <Puzzle size={16} />
        </button>
        <button className="nav-btn" onClick={() => togglePanel('settings')} title="设置">
          <Settings size={16} />
        </button>
      </div>
    </div>
  );
}
