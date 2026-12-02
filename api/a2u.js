module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const { uid } = req.body;
  const PI_KEY = process.env.PI_API_KEY;

  if (!PI_KEY) return res.status(500).json({ error: "NO PI_API_KEY" });
  if (!uid) return res.status(400).json({ error: "NO UID - auth first" });

  try {
    const r = await fetch(`https://api.testnet.minepi.com/v2/payments`, {
      method: 'POST',
      headers: { 
        'Authorization': `Key ${PI_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        amount: 0.1,
        memo: "5LIFE A2U Test - Vercel",
        metadata: { type: "a2u", app: "5LIFE" },
        uid: uid
      })
    });
    const d = await r.json();
    console.log("A2U", r.status, d);
    return res.status(r.status).json(d);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
