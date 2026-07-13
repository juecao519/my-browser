import { useEffect, useRef } from 'react';
import { useTabsStore } from '../../stores/useTabsStore';

interface WebViewProps {
  tabId: string;
  url: string;
}

export function WebView({ tabId, url }: WebViewProps) {
  const webviewRef = useRef<any>(null);
  const { updateTab } = useTabsStore();

  useEffect(() => {
    if (url === 'about:blank' || !url) return;
    const webview = webviewRef.current;
    if (!webview) return;

    const onStart = () => updateTab(tabId, { isLoading: true });
    const onStop = () => updateTab(tabId, { isLoading: false });
    const onPageTitle = (e: any) => updateTab(tabId, { title: e.title });
    const onUrlChange = (e: any) => updateTab(tabId, { url: e.url });
    const onFavicon = (e: any) => {
      if (e.favicons?.length) updateTab(tabId, { favicon: e.favicons[0] });
    };

    webview.addEventListener('did-start-loading', onStart);
    webview.addEventListener('did-stop-loading', onStop);
    webview.addEventListener('page-title-updated', onPageTitle);
    webview.addEventListener('did-navigate', onUrlChange);
    webview.addEventListener('did-navigate-in-page', onUrlChange);
    webview.addEventListener('page-favicon-updated', onFavicon);
    webview.addEventListener('did-navigate', () => {
      updateTab(tabId, { canGoBack: webview.canGoBack(), canGoForward: webview.canGoForward() });
    });

    return () => {
      webview.removeEventListener('did-start-loading', onStart);
      webview.removeEventListener('did-stop-loading', onStop);
      webview.removeEventListener('page-title-updated', onPageTitle);
      webview.removeEventListener('did-navigate', onUrlChange);
      webview.removeEventListener('did-navigate-in-page', onUrlChange);
      webview.removeEventListener('page-favicon-updated', onFavicon);
    };
  }, [tabId]);

  if (url === 'about:blank' || !url) {
    return (
      <div className="webview-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-app)' }}>
        <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          <h3 style={{ color: 'var(--text-heading)', margin: '0 0 8px' }}>新标签页</h3>
          <p style={{ fontSize: 13 }}>在地址栏输入网址开始浏览</p>
        </div>
      </div>
    );
  }

  return (
    <div className="webview-container">
      <webview
        ref={webviewRef}
        src={url}
        data-tab-id={tabId}
        style={{ width: '100%', height: '100%' }}
        allowpopups
        webpreferences="contextIsolation=yes, nodeIntegration=no"
      />
    </div>
  );
}
