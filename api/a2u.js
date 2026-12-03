export default async function handler(req, res){
  res.setHeader('Access-Control-Allow-Origin','*');
  res.setHeader('Access-Control-Allow-Methods','POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers','Content-Type');
  if(req.method==='OPTIONS') return res.status(200).end();
  const { uid } = req.body;
  const PI_API_KEY = process.env.PI_API_KEY;
  if(!PI_API_KEY) return res.status(500).json({error:"PI_API_KEY missing"});
  if(!uid) return res.status(400).json({error:"uid missing"});
  try{
    const r = await fetch(`https://api.minepi.com/v2/payments`,{
      method:'POST',
      headers:{'Authorization':`Key ${PI_API_KEY}`, 'Content-Type':'application/json'},
      body: JSON.stringify({
        amount: 0.1,
        memo: "5LIFE A2U TEST - 0.1 Test Pi for Mainnet",
        metadata: {test:"a2u", version:"2.5", app:"5LIFE"},
        uid: uid
      })
    });
    const data = await r.json();
    return res.status(r.status).json(data);
  }catch(e){ return res.status(500).json({error:e.message}); }
}
