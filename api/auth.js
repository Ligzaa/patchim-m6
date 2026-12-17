const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '2468';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const pw = String(body.password || '');
  if (pw !== ADMIN_PASSWORD) {
    return res.status(401).json({ ok: false, error: 'รหัสผ่านไม่ถูกต้อง' });
  }
  return res.status(200).json({ ok: true, cloud: !!process.env.BLOB_READ_WRITE_TOKEN });
}
