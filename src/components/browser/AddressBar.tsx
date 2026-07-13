import { useState, useCallback, useRef, useEffect } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Shield, ShieldOff, Star } from 'lucide-react';
import { useTabsStore } from '../../stores/useTabsStore';
import { v4 as uuid } from 'uuid';

export function AddressBar() {
  const { tabs, activeTabId, updateTab, addTab } = useTabsStore();
  const activeTab = tabs.find(t => t.id === activeTabId) || null;
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (activeTab) {
      setInputValue(activeTab.url === 'about:blank' ? '' : activeTab.url);
    }
  }, [activeTab?.id, activeTab?.url]);

  const handleNavigate = useCallback((url: string) => {
    let targetUrl = url.trim();
    if (!targetUrl) return;
    if (!targetUrl.startsWith('http://') && !targetUrl.startsWith('https://') && !targetUrl.startsWith('about:')) {
      if (targetUrl.includes('.') && !targetUrl.includes(' ')) {
        targetUrl = 'https://' + targetUrl;
      } else {
        targetUrl = 'https://www.google.com/search?q=' + encodeURIComponent(targetUrl);
      }
    }

    if (activeTabId) {
      updateTab(activeTabId, { url: targetUrl, isLoading: true });
    } else {
      const id = uuid();
      addTab({
        id, url: targetUrl, title: '加载中...', groupId: null,
        orderIndex: tabs.length, isPinned: false, isLoading: true,
        canGoBack: false, canGoForward: false, favicon: '',
        createdAt: new Date().toISOString(),
      });
    }
    setInputValue(targetUrl);
  }, [activeTabId, tabs.length, updateTab, addTab]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleNavigate(inputValue);
  };

  const handleGoBack = () => {
    if (activeTabId) {
      const webview = document.querySelector(`webview[data-tab-id="${activeTabId}"]`) as any;
      webview?.goBack();
    }
  };

  const handleGoForward = () => {
    if (activeTabId) {
      const webview = document.querySelector(`webview[data-tab-id="${activeTabId}"]`) as any;
      webview?.goForward();
    }
  };

  const handleRefresh = () => {
    if (activeTabId) {
      const webview = document.querySelector(`webview[data-tab-id="${activeTabId}"]`) as any;
      webview?.reload();
    }
  };

  const isSecure = activeTab?.url?.startsWith('https://');

  return (
    <div className="address-bar">
      <button className="nav-btn" onClick={handleGoBack} disabled={!activeTab?.canGoBack} title="后退">
        <ArrowLeft size={16} />
      </button>
      <button className="nav-btn" onClick={handleGoForward} disabled={!activeTab?.canGoForward} title="前进">
        <ArrowRight size={16} />
      </button>
      <button className="nav-btn" onClick={handleRefresh} title="刷新">
        <RotateCcw size={16} />
      </button>

      <div className="url-input-wrapper">
        {activeTab?.url && activeTab.url !== 'about:blank' ? (
          isSecure ? <Shield size={14} className="security-icon" /> : <ShieldOff size={14} style={{ color: 'var(--yellow)' }} />
        ) : null}
        <input
          ref={inputRef}
          className="url-input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="搜索或输入网址..."
        />
        {activeTab && (
          <button className="nav-btn" style={{ width: 22, height: 22 }} title="收藏此页">
            <Star size={12} />
          </button>
        )}
      </div>
    </div>
  );
}
