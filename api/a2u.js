export default async function handler(req,res){
 res.setHeader('Access-Control-Allow-Origin','*');
 res.setHeader('Access-Control-Allow-Methods','POST,OPTIONS');
 res.setHeader('Access-Control-Allow-Headers','Content-Type');
 if(req.method==='OPTIONS') return res.status(200).end();
 const {uid}=req.body;
 try{
  const r=await fetch(`https://api.testnet.minepi.com/v2/payments`,{
   method:'POST',
   headers:{'Authorization':`Key ${process.env.PI_API_KEY}`,'Content-Type':'application/json'},
   body:JSON.stringify({amount:0.1,memo:"5LIFE A2U Test",metadata:{test:"a2u"},uid})
  });
  const d=await r.json(); console.log('A2U',r.status,d);
  return res.status(r.status).json(d);
 }catch(e){ return res.status(500).json({error:e.message}) }
}
