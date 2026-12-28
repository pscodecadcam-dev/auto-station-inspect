module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(200).json({ status: 'proxy ready' });
  try {
    const body = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
    const r = await fetch(process.env.GAS_URL, { method: 'POST', body });
    res.status(200).json(await r.json());
  } catch (e) {
    res.status(200).json({ error: 'ติดต่อ Apps Script ไม่สำเร็จ: ' + e.message });
  }
};
