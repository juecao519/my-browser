const API_BASE = 'http://127.0.0.1:54765';

export async function queryDb(sql: string, params: any[] = []): Promise<any[]> {
  // Uses the REST API server instead of direct DB access
  try {
    const res = await fetch(`${API_BASE}/api/db/query`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sql, params }),
    });
    if (res.ok) return await res.json();
  } catch { }
  return [];
}

export async function executeDb(sql: string, params: any[] = []): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/api/db/execute`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sql, params }),
    });
    return res.ok;
  } catch { return false; }
}

// Convenience methods
export const db = {
  getHistory: (limit = 50) => fetch(`${API_BASE}/api/history?limit=${limit}`).then(r => r.json()),
  getFavorites: () => fetch(`${API_BASE}/api/favorites`).then(r => r.json()),
  getConversations: () => fetch(`${API_BASE}/api/conversations`).then(r => r.json()),
  getMessages: (convId: string) => fetch(`${API_BASE}/api/conversations/${convId}/messages`).then(r => r.json()),
  getSettings: () => fetch(`${API_BASE}/api/settings`).then(r => r.json()),
  getSkills: () => fetch(`${API_BASE}/api/skills`).then(r => r.json()),
};
