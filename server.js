const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const PI_API_KEY = process.env.PI_API_KEY || "gpgfz5wvrh3ixfnbqsctjg5nf6tsj4160xe7b5bdu4bnpwngpkyhlf3ezp3jma3g";
const PI_BASE = "https://api.testnet.minepi.com";
const PI_BASE_MAIN = "https://api.minepi.com";

async function piFetch(path, method, body, useMain=false){
  const base = useMain ? PI_BASE_MAIN : PI_BASE;
  let r = await fetch(`${base}${path}`, {
    method,
    headers: { 'Authorization': `Key ${PI_API_KEY}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  });
  let data = await r.json().catch(()=>({}));
  // fallback to mainnet if testnet fails
  if(!r.ok && !useMain && (r.status===404 || r.status===400)){
    r = await fetch(`${PI_BASE_MAIN}${path}`, {
      method,
      headers: { 'Authorization': `Key ${PI_API_KEY}`, 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined
    });
    data = await r.json().catch(()=>({}));
  }
  return { ok: r.ok, status: r.status, data };
}

app.get('/', (req,res)=> res.send('5LIFE A2U Backend Running - FIXED v3 FULL'));

// ===== U2A - APPROVE =====
async function handleApprove(req,res){
  const { paymentId, paymentID, payment_id } = req.body || {};
  const pid = paymentId || paymentID || payment_id || req.params.id;
  if(!pid) return res.status(400).json({error:"paymentId required"});
  console.log("APPROVE", pid);
  const { ok, status, data } = await piFetch(`/v2/payments/${pid}/approve`, 'POST');
  console.log("Approve resp", status, data);
  if(!ok) return res.status(status).json(data);
  return res.json(data);
}
app.post('/approve', handleApprove);
app.post('/api/approve', handleApprove);
app.post('/api/payments/approve', handleApprove);
app.post('/payments/approve', handleApprove);
app.post('/v2/payments/:id/approve', (req,res)=> handleApprove(req,res));

// ===== U2A - COMPLETE =====
async function handleComplete(req,res){
  const { paymentId, paymentID, txid, txID } = req.body || {};
  const pid = paymentId || paymentID || req.params.id;
  const finalTxid = txid || txID || req.body.txid;
  if(!pid) return res.status(400).json({error:"paymentId required"});
  if(!finalTxid) return res.status(400).json({error:"txid required"});
  console.log("COMPLETE", pid, finalTxid);
  const { ok, status, data } = await piFetch(`/v2/payments/${pid}/complete`, 'POST', { txid: finalTxid });
  console.log("Complete resp", status, data);
  if(!ok) return res.status(status).json(data);
  return res.json(data);
}
app.post('/complete', handleComplete);
app.post('/api/complete', handleComplete);
app.post('/api/payments/complete', handleComplete);
app.post('/payments/complete', handleComplete);
app.post('/v2/payments/:id/complete', (req,res)=> handleComplete(req,res));

// ===== A2U - TEST =====
app.post('/a2u', async (req,res)=>{
  const { uid } = req.body;
  if(!uid) return res.status(400).json({error:"uid required"});
  try{
    console.log("A2U request uid:", uid);
    // Try to create A2U payment via Pi API
    const { ok, status, data } = await piFetch(`/v2/payments`, 'POST', {
      amount: 0.1,
      memo: "5LIFE A2U Test - 0.1 Pi",
      metadata: { type:"a2u_test" },
      uid: uid
    });
    console.log("A2U create resp", status, data);
    if(!ok){
      // Provide helpful error for not_found
      if(status===404 || data.type?.includes('not_found')){
        return res.status(400).json({
          error: "Pi wallet ng user na ito hindi pa naka-create sa Testnet! Buksan Pi Browser > wallet.pi > switch to TESTNET > Create Wallet > Get Test-Pi from faucet.",
          raw: data,
          fix: "CREATE_TESTNET_WALLET"
        });
      }
      return res.status(status).json(data);
    }
    return res.json({success:true, txid: data.txid || data.identifier, paymentId: data.identifier, raw:data});
  }catch(e){
    console.error("A2U Error", e);
    return res.status(500).json({error:e.message});
  }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, ()=> console.log("Backend FIXED v3 running on", PORT)); 
