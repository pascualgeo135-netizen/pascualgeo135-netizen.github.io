export default async function handler(req, res){
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if(req.method==='OPTIONS') return res.status(200).end();

  try{
    const {uid, username} = req.body;
    const r = await fetch('https://api.minepi.com/v2/payments',{
      method:'POST',
      headers:{
        'Authorization': `Key ${process.env.PI_API_KEY}`,
        'Content-Type':'application/json'
      },
      body: JSON.stringify({
        amount: 0.1,
        memo: `5LIFE A2U test for ${username}`,
        metadata: {action:"a2u_test", for: username},
        uid: uid
      })
    });
    const data = await r.json();
    return res.status(200).json(data);
  }catch(e){ return res.status(500).json({error:e.message}) }
}
