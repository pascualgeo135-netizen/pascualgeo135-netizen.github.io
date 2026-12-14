export default async function handler(req,res){
  res.setHeader('Access-Control-Allow-Origin','*');
  res.setHeader('Access-Control-Allow-Methods','POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers','Content-Type');
  if(req.method==='OPTIONS') return res.status(200).end();
  try{
    const {uid}=req.body;
    const r=await fetch(`https://api.testnet.minepi.com/v2/payments`,{method:'POST',headers:{Authorization:`Key ${process.env.PI_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({amount:0.1,memo:"5LIFE A2U Test",metadata:{type:"a2u"},uid})});
    const d=await r.json(); return res.status(200).json(d);
  }catch(e){return res.status(500).json({error:e.message})}
}
