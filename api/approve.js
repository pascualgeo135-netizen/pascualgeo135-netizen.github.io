module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const { paymentId } = req.body;
  const PI_KEY = process.env.PI_API_KEY;
  
  if (!PI_KEY) return res.status(500).json({ error: "NO PI_API_KEY in Vercel Env" });
  if (!paymentId) return res.status(400).json({ error: "NO paymentId" });

  try {
    const r = await fetch(`https://api.testnet.minepi.com/v2/payments/${paymentId}/approve`, {
      method: 'POST',
      headers: { 'Authorization': `Key ${PI_KEY}` }
    });
    const d = await r.json();
    console.log("APPROVE", r.status, d);
    return res.status(r.status).json(d);
  } catch (e) {
    console.log("APPROVE ERROR", e.message);
    return res.status(500).json({ error: e.message });
  }
}
