const API_BASE = 'http://127.0.0.1:54765';

export interface SearchResult {
  title: string;
  url: string;
  snippet: string;
}

export async function webSearch(query: string, maxResults = 5): Promise<SearchResult[]> {
  try {
    const res = await fetch(
      `${API_BASE}/api/search?q=${encodeURIComponent(query)}&max=${maxResults}`
    );
    if (res.ok) {
      return await res.json();
    }
  } catch { /* fallback */ }

  // Simulated results for demo
  return [
    { title: `${query} - 搜索结果 1`, url: `https://example.com/1`, snippet: `关于 ${query} 的相关信息...` },
    { title: `${query} - 搜索结果 2`, url: `https://example.com/2`, snippet: `深入了解 ${query} 的更多内容...` },
  ];
}

export async function webFetch(url: string): Promise<string> {
  try {
    const res = await fetch(`${API_BASE}/api/fetch?url=${encodeURIComponent(url)}`);
    if (res.ok) {
      const data = await res.json();
      return data.content || '';
    }
  } catch { /* fallback */ }
  return `[无法获取 ${url} 的内容]`;
}
