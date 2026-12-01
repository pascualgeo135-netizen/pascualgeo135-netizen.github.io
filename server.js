const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const PI_API_KEY = process.env.PI_API_KEY || "gpgfz5wvrh3ixfnbqsctjg5nf6tsj4160xe7b5bdu4bnpwngpkyhlf3ezp3jma3g";
const API_BASE = "https://api.testnet.minepi.com";

app.get('/', (req,res)=> res.send('5LIFE A2U Backend Running - FIXED v2'));

app.post('/a2u', async (req,res)=>{
  const {uid} = req.body;
  console.log("A2U request uid:", uid);
  if(!uid) return res.status(400).json({error:"uid required"});
  try{
    const r = await fetch(`${API_BASE}/v2/payments`,{
      method:'POST',
      headers:{
        'Authorization':`Key ${PI_API_KEY}`,
        'Content-Type':'application/json'
      },
      body: JSON.stringify({
        amount: 0.1,
        memo: "5LIFE A2U Test - 0.1 Pi",
        metadata: {app:"5life"},
        uid: uid
      })
    });
    const data = await r.json();
    console.log("Pi response:", data);
    if(!r.ok) return res.status(r.status).json(data);
    return res.json({success:true, txid: data.txid || data.identifier, raw:data});
  }catch(e){
    console.error(e);
    return res.status(500).json({error:e.message});
  }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, ()=> console.log("Backend running", PORT));
