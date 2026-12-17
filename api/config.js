import { list, put } from '@vercel/blob';

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '2468';
const CONFIG_KEY = 'gi-config.json';

export default async function handler(req, res) {
  const hasBlob = !!process.env.BLOB_READ_WRITE_TOKEN;

  if (req.method === 'GET') {
    if (!hasBlob) {
      return res.status(200).json({ cloud: false, data: null });
    }
    try {
      const { blobs } = await list({ prefix: CONFIG_KEY });
      const found = blobs.find(b => b.pathname === CONFIG_KEY) || blobs[0];
      if (!found) {
        return res.status(200).json({ cloud: true, data: null });
      }
      const r = await fetch(found.url + '?t=' + Date.now(), { cache: 'no-store' });
      if (!r.ok) {
        return res.status(200).json({ cloud: true, data: null });
      }
      const data = await r.json();
      return res.status(200).json({ cloud: true, data });
    } catch (err) {
      console.error('GET /api/config error:', err);
      return res.status(500).json({ cloud: true, error: 'Failed to load config' });
    }
  }

  if (req.method === 'POST') {
    const pw = String(req.headers['x-admin-password'] || '');
    if (pw !== ADMIN_PASSWORD) {
      return res.status(401).json({ ok: false, error: 'รหัสผ่านไม่ถูกต้อง' });
    }
    if (!hasBlob) {
      return res.status(503).json({ ok: false, cloud: false, error: 'BLOB_READ_WRITE_TOKEN is not configured' });
    }
    try {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      const blob = await put(CONFIG_KEY, JSON.stringify(body, null, 2), {
        access: 'public',
        addRandomSuffix: false,
        contentType: 'application/json',
        cacheControlMaxAge: 0,
      });
      return res.status(200).json({ ok: true, cloud: true, url: blob.url });
    } catch (err) {
      console.error('POST /api/config error:', err);
      return res.status(500).json({ ok: false, error: 'Failed to save config' });
    }
  }

  return res.status(405).json({ ok: false, error: 'Method not allowed' });
}
