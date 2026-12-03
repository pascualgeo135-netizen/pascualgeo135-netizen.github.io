export default async function handler(req, res){
  res.setHeader('Access-Control-Allow-Origin','*');
  res.setHeader('Access-Control-Allow-Methods','POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers','Content-Type');
  if(req.method==='OPTIONS') return res.status(200).end();
  const { paymentId } = req.body;
  const PI_API_KEY = process.env.PI_API_KEY;
  if(!PI_API_KEY) return res.status(500).json({error:"PI_API_KEY missing in Vercel Env"});
  try{
    const r = await fetch(`https://api.minepi.com/v2/payments/${paymentId}/approve`,{
      method:'POST',
      headers:{'Authorization':`Key ${PI_API_KEY}`}
    });
    const data = await r.json();
    return res.status(r.status).json(data);
  }catch(e){ return res.status(500).json({error:e.message}); }
}
