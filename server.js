const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
const app = express();
app.use(cors());
app.use(express.json());

const PI_KEY = process.env.PI_API_KEY;
const PI_BASE = "https://api.testnet.minepi.com";

app.get('/', (req,res)=>{
  res.send("5LIFE A2U Backend FIXED v4 - A2U TESTNET ONLY - LIVE");
});

app.post('/approve', async (req,res)=>{
  try{
    const {paymentId}=req.body;
    console.log("APPROVE:",paymentId);
    const r=await fetch(`${PI_BASE}/v2/payments/${paymentId}/approve`,{
      method:'POST',
      headers:{'Authorization':`Key ${PI_KEY}`}
    });
    const data=await r.json();
    console.log("Approve response:",JSON.stringify(data));
    if(!r.ok) return res.status(r.status).json(data);
    res.json(data);
  }catch(e){ console.log(e); res.status(500).json({error:e.message}); }
});

app.post('/complete', async (req,res)=>{
  try{
    const {paymentId,txid}=req.body;
    console.log("COMPLETE:",paymentId,txid);
    const r=await fetch(`${PI_BASE}/v2/payments/${paymentId}/complete`,{
      method:'POST',
      headers:{'Authorization':`Key ${PI_KEY}`,'Content-Type':'application/json'},
      body:JSON.stringify({txid:txid})
    });
    const data=await r.json();
    console.log("Complete response:",JSON.stringify(data));
    if(!r.ok) return res.status(r.status).json(data);
    res.json(data);
  }catch(e){ console.log(e); res.status(500).json({error:e.message}); }
});

app.post('/a2u', async (req,res)=>{
  try{
    const {uid}=req.body;
    console.log("A2U attempt UID:",uid);
    const r=await fetch(`${PI_BASE}/v2/payments`,{
      method:'POST',
      headers:{'Authorization':`Key ${PI_KEY}`,'Content-Type':'application/json'},
      body:JSON.stringify({
        amount:0.1,
        memo:"5LIFE A2U Test 0.1",
        metadata:{purpose:"a2u_test"},
        uid:uid
      })
    });
    const data=await r.json();
    console.log("Pi A2U raw response:",JSON.stringify(data));
    console.log("Status:",r.status);
    if(!r.ok) return res.status(r.status).json(data);
    res.json(data);
  }catch(e){
    console.log("A2U exception:",e);
    res.status(500).json({error:e.message});
  }
});

const PORT=process.env.PORT||3000;
app.listen(PORT,()=>console.log("Backend LIVE on "+PORT));
