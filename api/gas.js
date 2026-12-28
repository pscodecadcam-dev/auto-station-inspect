module.exports = async (req, res) => {
  const url = (process.env.GAS_URL || 'https://script.google.com/macros/s/AKfycbzrOO7yv_kxsNTRS-ZHmqFhR11Qd0-S_QmLoKWIBbNkJGC02YBFGLGAxzmI40ZBFCNX/exec').trim();
  const test = req.method !== 'POST';
  try {
    if (!url) throw new Error('ไม่พบ GAS_URL ใน Vercel');
    const body = test ? '{}'
      : typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
    const r = await fetch(url, { method: 'POST', body });
    const text = await r.text();
    let data;
    try { data = JSON.parse(text); }
    catch { throw new Error('Google ไม่ได้ตอบเป็นข้อมูล (HTTP ' + r.status + ') ตรวจ URL และสิทธิ์ Anyone'); }
    res.status(200).json(data);
  } catch (e) {
    res.status(200).json({ error: e.message });
  }
};
