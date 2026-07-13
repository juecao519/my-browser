const express = require('express');
const cors = require('cors');
const https = require('https');
const http = require('http');
const { queryAll, queryOne, run } = require('./database.cjs');

let server = null;

async function startApiServer() {
  return new Promise((resolve) => {
    const app = express();
    app.use(cors());
    app.use(express.json({ limit: '10mb' }));

    // Health
    app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

    // ---- Tabs ----
    app.get('/api/tabs', (req, res) => {
      res.json(queryAll('SELECT * FROM tabs ORDER BY order_index ASC'));
    });
    app.post('/api/tabs', (req, res) => {
      const { id, url, title, groupId, orderIndex } = req.body;
      run('INSERT INTO tabs (id, url, title, group_id, order_index) VALUES (?,?,?,?,?)',
        [id, url || '', title || '新标签页', groupId || null, orderIndex || 0]);
      res.json({ success: true });
    });
    app.put('/api/tabs/:id', (req, res) => {
      const { url, title, groupId, isPinned, orderIndex } = req.body;
      const fields = []; const values = [];
      if (url !== undefined) { fields.push('url=?'); values.push(url); }
      if (title !== undefined) { fields.push('title=?'); values.push(title); }
      if (groupId !== undefined) { fields.push('group_id=?'); values.push(groupId); }
      if (isPinned !== undefined) { fields.push('is_pinned=?'); values.push(isPinned ? 1 : 0); }
      if (orderIndex !== undefined) { fields.push('order_index=?'); values.push(orderIndex); }
      if (fields.length > 0) {
        values.push(req.params.id);
        run(`UPDATE tabs SET ${fields.join(',')} WHERE id=?`, values);
      }
      res.json({ success: true });
    });
    app.delete('/api/tabs/:id', (req, res) => {
      run('DELETE FROM tabs WHERE id=?', [req.params.id]);
      res.json({ success: true });
    });

    // ---- History ----
    app.get('/api/history', (req, res) => {
      const limit = parseInt(req.query.limit) || 50;
      res.json(queryAll('SELECT * FROM history ORDER BY visited_at DESC LIMIT ?', [limit]));
    });
    app.post('/api/history', (req, res) => {
      const { id, url, title } = req.body;
      run('INSERT INTO history (id, url, title) VALUES (?,?,?)', [id, url, title]);
      res.json({ success: true });
    });

    // ---- Favorites ----
    app.get('/api/favorites', (req, res) => {
      res.json(queryAll('SELECT * FROM favorites ORDER BY order_index ASC'));
    });
    app.post('/api/favorites', (req, res) => {
      const { id, type, url, title, content, parentId, color } = req.body;
      run('INSERT INTO favorites (id,type,url,title,content,parent_id,color) VALUES (?,?,?,?,?,?,?)',
        [id, type, url || null, title, content || null, parentId || null, color || null]);
      res.json({ success: true });
    });
    app.delete('/api/favorites/:id', (req, res) => {
      run('DELETE FROM favorites WHERE id=?', [req.params.id]);
      res.json({ success: true });
    });

    // ---- Conversations ----
    app.get('/api/conversations', (req, res) => {
      res.json(queryAll('SELECT * FROM conversations ORDER BY updated_at DESC'));
    });
    app.post('/api/conversations', (req, res) => {
      const { id, title } = req.body;
      run('INSERT INTO conversations (id, title) VALUES (?,?)', [id, title || '新对话']);
      res.json({ success: true });
    });
    app.get('/api/conversations/:id/messages', (req, res) => {
      res.json(queryAll('SELECT * FROM messages WHERE conversation_id=? ORDER BY created_at ASC', [req.params.id]));
    });
    app.post('/api/conversations/:id/messages', (req, res) => {
      const { id, role, content, metadata } = req.body;
      run('INSERT INTO messages (id,conversation_id,role,content,metadata) VALUES (?,?,?,?,?)',
        [id, req.params.id, role, content, JSON.stringify(metadata || {})]);
      run("UPDATE conversations SET updated_at=datetime('now') WHERE id=?", [req.params.id]);
      res.json({ success: true });
    });

    // ---- Skills ----
    app.get('/api/skills', (req, res) => {
      res.json(queryAll('SELECT * FROM skills ORDER BY created_at ASC'));
    });
    app.post('/api/skills', (req, res) => {
      const { id, name, promptTemplate, icon, color } = req.body;
      run('INSERT INTO skills (id,name,prompt_template,icon,color) VALUES (?,?,?,?,?)',
        [id, name, promptTemplate, icon || 'Sparkles', color || '#8b5cf6']);
      res.json({ success: true });
    });
    app.put('/api/skills/:id', (req, res) => {
      const { name, promptTemplate, icon, color } = req.body;
      run('UPDATE skills SET name=?,prompt_template=?,icon=?,color=? WHERE id=?',
        [name, promptTemplate, icon, color, req.params.id]);
      res.json({ success: true });
    });
    app.delete('/api/skills/:id', (req, res) => {
      run('DELETE FROM skills WHERE id=?', [req.params.id]);
      res.json({ success: true });
    });

    // ---- Settings ----
    app.get('/api/settings', (req, res) => {
      const rows = queryAll('SELECT * FROM settings');
      const settings = {};
      for (const r of rows) {
        try { settings[r.key] = JSON.parse(r.value); }
        catch { settings[r.key] = r.value; }
      }
      res.json(settings);
    });
    app.put('/api/settings', (req, res) => {
      for (const [key, value] of Object.entries(req.body)) {
        const existing = queryOne('SELECT key FROM settings WHERE key=?', [key]);
        if (existing) {
          run('UPDATE settings SET value=? WHERE key=?', [JSON.stringify(value), key]);
        } else {
          run('INSERT INTO settings (key, value) VALUES (?,?)', [key, JSON.stringify(value)]);
        }
      }
      res.json({ success: true });
    });

    // ---- AI Chat (proxies to OpenAI/Ollama compatible API) ----
    app.post('/api/ai/chat', async (req, res) => {
      const { messages, options } = req.body;
      const apiKey = process.env['OPENAI_API_KEY'];
      const baseUrl = (process.env['OPENAI_BASE_URL'] || 'https://api.openai.com/v1').replace(/\/+$/, '');
      const model = options?.model || 'gpt-4o-mini';

      if (!apiKey || apiKey.startsWith('sk-placeholder')) {
        return res.json({
          content: `你好！我是 MyBrowser AI 助手。

我注意到你还没有配置 AI API Key。请前往 **设置面板 → AI 模型** 配置以下任一选项：

1️⃣ **OpenAI API Key** — 使用 GPT-4o/GPT-4.1
2️⃣ **自定义 API 端点** — 如 http://localhost:11434/v1 (Ollama)
3️⃣ **API Key** — 输入你的密钥

配置完成后，我就能为你提供智能回复、搜索、文件生成等能力了！`
        });
      }

      try {
        const response = await fetch(`${baseUrl}/chat/completions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model,
            messages: messages.map(m => ({ role: m.role, content: m.content })),
            temperature: options?.temperature ?? 0.7,
            max_tokens: options?.maxTokens ?? 2048,
            stream: false,
          }),
        });
        const data = await response.json();
        const content = data.choices?.[0]?.message?.content || JSON.stringify(data);
        res.json({ content });
      } catch (e) {
        res.json({
          content: `AI 服务调用失败: ${e.message}\n\n请检查 API 端点配置和网络连接。`,
        });
      }
    });

    // ---- Web Search ----
    app.get('/api/search', async (req, res) => {
      const query = req.query.q;
      const maxResults = parseInt(req.query.max) || 5;
      if (!query) return res.json([]);

      try {
        const response = await fetch(
          `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`,
          { headers: { 'User-Agent': 'MyBrowser/1.0' } }
        );
        const html = await response.text();
        const results = [];
        const titleRegex = /class="result__title">[^<]*<a[^>]*href="([^"]*)"[^>]*>([^<]*)</g;
        const snippetRegex = /class="result__snippet">(.*?)</g;
        let tMatch, sMatch;
        while ((tMatch = titleRegex.exec(html)) && results.length < maxResults) {
          const title = tMatch[2].replace(/<[^>]*>/g, '').trim();
          const url = tMatch[1];
          const snippet = ((sMatch = snippetRegex.exec(html)) ? sMatch[1].replace(/<[^>]*>/g, '').trim() : '');
          if (title) results.push({ title, url, snippet });
        }
        res.json(results);
      } catch (e) {
        res.json([]);
      }
    });

    // ---- Web Fetch ----
    app.get('/api/fetch', async (req, res) => {
      const url = req.query.url;
      if (!url) return res.json({ content: '' });
      try {
        const response = await fetch(url, {
          headers: { 'User-Agent': 'MyBrowser/1.0' },
          signal: AbortSignal.timeout(10000),
        });
        const html = await response.text();
        // Simple text extraction
        const text = html.replace(/<style[^>]*>[^<]*<\/style>/g, '')
          .replace(/<script[^>]*>[^<]*<\/script>/g, '')
          .replace(/<[^>]+>/g, ' ')
          .replace(/&[^;]+;/g, ' ')
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 10000);
        res.json({ content: text, url, title: (html.match(/<title>([^<]*)<\/title>/i) || ['', ''])[1] });
      } catch (e) {
        res.json({ content: `[Error: ${e.message}]`, url });
      }
    });

    // ---- DB Query (for internal tools) ----
    app.post('/api/db/query', (req, res) => {
      const { sql, params } = req.body;
      try { res.json(queryAll(sql, params || [])); }
      catch (e) { res.status(400).json({ error: e.message }); }
    });

    app.post('/api/db/execute', (req, res) => {
      const { sql, params } = req.body;
      try { run(sql, params || []); res.json({ success: true }); }
      catch (e) { res.status(400).json({ error: e.message }); }
    });

    // Start server
    server = app.listen(0, '127.0.0.1', () => {
      const port = server.address().port;
      console.log(`[MyBrowser API] Server running on http://127.0.0.1:${port}`);
      resolve(port);
    });
  });
}

function stopApiServer() {
  if (server) server.close();
}

module.exports = { startApiServer, stopApiServer };
