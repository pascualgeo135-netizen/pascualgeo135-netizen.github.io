// A2U - App to User
export default async function handler(req, res){
  res.setHeader('Access-Control-Allow-Origin','*');
  if(req.method==='OPTIONS') return res.status(200).end();
  const {uid, amount, memo} = req.body;
  const r = await fetch(`https://api.minepi.com/v2/payments`,{
    method:'POST',
    headers:{
      'Authorization':`Key ${process.env.PI_API_KEY}`,
      'Content-Type':'application/json'
    },
    body: JSON.stringify({amount, memo, metadata:{for:uid}, uid})
  });
  const data = await r.json();
  return res.status(200).json(data);
}
