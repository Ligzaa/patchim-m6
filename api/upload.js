import { put, del } from '@vercel/blob';

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '2468';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  const pw = String(req.headers['x-admin-password'] || '');
  if (pw !== ADMIN_PASSWORD) {
    return res.status(401).json({ ok: false, error: 'รหัสผ่านไม่ถูกต้อง' });
  }
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return res.status(503).json({ ok: false, cloud: false, error: 'BLOB_READ_WRITE_TOKEN is not configured' });
  }

  if (req.method === 'POST') {
    try {
      const rawName = String(req.query.filename || 'file').replace(/[^a-zA-Z0-9._-]/g, '_');
      const folder = String(req.query.folder || 'uploads').replace(/[^a-zA-Z0-9/_-]/g, '');
      const pathname = `${folder}/${rawName}`;
      const contentType = req.headers['content-type'] || 'application/octet-stream';
      const blob = await put(pathname, req, {
        access: 'public',
        addRandomSuffix: true,
        contentType,
      });
      return res.status(200).json({ ok: true, url: blob.url, pathname: blob.pathname });
    } catch (err) {
      console.error('POST /api/upload error:', err);
      return res.status(500).json({ ok: false, error: 'Upload failed' });
    }
  }

  if (req.method === 'DELETE') {
    try {
      const url = String(req.query.url || '');
      if (!url) return res.status(400).json({ ok: false, error: 'Missing url' });
      await del(url);
      return res.status(200).json({ ok: true });
    } catch (err) {
      console.error('DELETE /api/upload error:', err);
      return res.status(500).json({ ok: false, error: 'Delete failed' });
    }
  }

  return res.status(405).json({ ok: false, error: 'Method not allowed' });
}
