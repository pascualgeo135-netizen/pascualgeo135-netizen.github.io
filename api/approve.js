
export default async function handler(req,res){
 res.setHeader('Access-Control-Allow-Origin','*');
 res.setHeader('Access-Control-Allow-Methods','POST,OPTIONS');
 res.setHeader('Access-Control-Allow-Headers','Content-Type');
 if(req.method==='OPTIONS') return res.status(200).end();
 const {paymentId}=req.body;
 if(!paymentId) return res.status(400).json({error:'no paymentId'});
 try{
  const r=await fetch(`https://api.testnet.minepi.com/v2/payments/${paymentId}/approve`,{
   method:'POST',
   headers:{'Authorization':`Key ${process.env.PI_API_KEY}`,'Content-Type':'application/json'}
  });
  const d=await r.json();
  console.log('APPROVE',r.status,d);
  return res.status(r.status).json(d);
 }catch(e){ return res.status(500).json({error:e.message}) }
}
