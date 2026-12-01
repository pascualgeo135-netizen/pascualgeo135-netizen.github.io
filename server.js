const express = require('express');
const cors = require('cors');
const StellarSdk = require('stellar-sdk');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

const PI_API_KEY = process.env.PI_API_KEY || "gpgfz5wvrh3ixfnbqsctjg5nf6tsj4160xe7b5bdu4bnpwngpkyhlf3ezp3jma3g";
const API_BASE = "https://api.testnet.minepi.com";
const HORIZON = "https://api.testnet.minepi.com";
const APP_WALLET = "GBRC3L56XKGN2QBO37XERUOQNNIQW6YQLIZRJX45YPRQDBHWCGBSXCLM";
const SECRET = process.env.APP_WALLET_SECRET; // Ilagay sa Render Env Var!

app.get('/', (req,res)=>res.send('5LIFE A2U Backend Running'));

app.post('/a2u', async (req,res)=>{
  try{
    const {uid} = req.body;
    if(!uid) return res.status(400).json({error:"uid required"});
    if(!SECRET) return res.status(500).json({error:"APP_WALLET_SECRET not set in env"});

    // 1. Create payment
    const create = await axios.post(`${API_BASE}/v2/payments`, 
      {amount:0.1, memo:"5LIFE A2U Test", metadata:{type:"a2u_test"}, uid},
      {headers:{Authorization:`Key ${PI_API_KEY}`, 'Content-Type':'application/json'}}
    );
    const payment = create.data;
    console.log("Created:", payment.identifier, "to", payment.to_address);

    // 2. Build Stellar TX
    const server = new StellarSdk.Horizon.Server(HORIZON);
    const sourceAccount = await server.loadAccount(APP_WALLET);
    const fee = await server.fetchBaseFee();
    
    const tx = new StellarSdk.TransactionBuilder(sourceAccount, {
      fee: fee.toString(),
      networkPassphrase: "Pi Testnet"
    })
    .addOperation(StellarSdk.Operation.payment({
      destination: payment.to_address,
      asset: StellarSdk.Asset.native(),
      amount: "0.1"
    }))
    .addMemo(StellarSdk.Memo.text(payment.identifier))
    .setTimeout(180)
    .build();
    
    tx.sign(StellarSdk.Keypair.fromSecret(SECRET));
    const result = await server.submitTransaction(tx);
    console.log("Submitted TX:", result.hash);

    // 3. Complete
    await axios.post(`${API_BASE}/v2/payments/${payment.identifier}/complete`,
      {txid: result.hash},
      {headers:{Authorization:`Key ${PI_API_KEY}`, 'Content-Type':'application/json'}}
    );

    res.json({success:true, paymentId: payment.identifier, txid: result.hash, to: payment.to_address});
  }catch(e){
    console.error(e.response?.data || e.message);
    res.status(500).json({error: e.response?.data || e.message});
  }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, ()=>console.log(`Running on ${PORT}`));
