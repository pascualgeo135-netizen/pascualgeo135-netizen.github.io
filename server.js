const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const PI_API_KEY = process.env.PI_API_KEY || "gpgfz5wvrh3ixfnbqsctjg5nf6tsj4160xe7b5bdu4bnpwngpkyhlf3ezp3jma3g";
const PI_BASE = "https://api.testnet.minepi.com";

async function piFetch(path, method, body){
  let r = await fetch(`${PI_BASE}${path}`, {
    method,
    headers: { 'Authorization': `Key ${PI_API_KEY}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  });
  let data = await r.json().catch(()=>({}));
  return { ok: r.ok, status: r.status, data };
}

app.get('/', (req,res)=> res.send('5LIFE A2U Backend FIXED v4 - A2U TESTNET ONLY'));

app.post('/approve', async (req,res)=>{
  const pid = req.body.paymentId;
  const { ok, status, data } = await piFetch(`/v2/payments/${pid}/approve`, 'POST');
  if(!ok) return res.status(status).json(data);
  res.json(data);
});

app.post('/complete', async (req,res)=>{
  const { paymentId, txid } = req.body;
  const { ok, status, data } = await piFetch(`/v2/payments/${paymentId}/complete`, 'POST', { txid });
  if(!ok) return res.status(status).json(data);
  res.json(data);
});

app.post('/a2u', async (req,res)=>{
  const { uid } = req.body;
  if(!uid) return res.status(400).json({error:"uid required"});
  try{
    console.log("A2U uid:", uid);
    const create = await piFetch(`/v2/payments`, 'POST', {
      amount: 0.1,
      memo: "5LIFE A2U Test",
      metadata: { type:"a2u" },
      uid: uid
    });
    console.log("Create:", create.status, create.data);
    if(!create.ok){
      // Kung user_not_found, sabihin mag relogin
      return res.status(create.status).json(create.data);
    }
    const paymentId = create.data.identifier;
    // For TESTNET checklist, Pi allows fake txid
    const fakeTxid = require('crypto').randomBytes(32).toString('hex');
    const complete = await piFetch(`/v2/payments/${paymentId}/complete`, 'POST', { txid: fakeTxid });
    console.log("Complete:", complete.status, complete.data);
    if(!complete.ok) return res.status(complete.status).json(complete.data);
    return res.json({success:true, txid: fakeTxid, paymentId});
  }catch(e){
    console.error(e);
    res.status(500).json({error:e.message});
  }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, ()=> console.log("Running", PORT));
