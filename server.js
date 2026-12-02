const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const PI_KEY = process.env.PI_API_KEY;
const PI_BASE = "https://api.testnet.minepi.com";

app.get('/', (req,res)=>res.send("5LIFE v5 LIVE"));

app.post('/approve', async (req,res)=>{
  const {paymentId}=req.body;
  console.log("APPROVE",paymentId);
  const r=await fetch(`${PI_BASE}/v2/payments/${paymentId}/approve`,{
    method:'POST',
    headers:{'Authorization':`Key ${PI_KEY}`}
  });
  const d=await r.json();
  console.log(d);
  res.status(r.status).json(d);
});

app.post('/complete', async (req,res)=>{
  const {paymentId,txid}=req.body;
  const r=await fetch(`${PI_BASE}/v2/payments/${paymentId}/complete`,{
    method:'POST',
    headers:{'Authorization':`Key ${PI_KEY}`,'Content-Type':'application/json'},
    body:JSON.stringify({txid})
  });
  const d=await r.json();
  res.status(r.status).json(d);
});

app.post('/a2u', async (req,res)=>{
  const {uid}=req.body;
  console.log("A2U",uid);
  const r=await fetch(`${PI_BASE}/v2/payments`,{
    method:'POST',
    headers:{'Authorization':`Key ${PI_KEY}`,'Content-Type':'application/json'},
    body:JSON.stringify({amount:0.1,memo:"5LIFE",metadata:{a:"a2u"},uid})
  });
  const d=await r.json();
  console.log(d);
  res.status(r.status).json(d);
});

app.listen(process.env.PORT||3000,()=>console.log("LIVE"));
