// Vercel Serverless: POST /api/send-otp -> uses MSG91
// Set MSG91_AUTH_KEY in Vercel Env Vars
export default async function handler(req,res){
  if(req.method!=='POST') return res.status(405).json({error:'POST only'});
  const {phone}= req.body||{};
  if(!phone) return res.status(400).json({error:'phone required'});
  const authKey = process.env.MSG91_AUTH_KEY;
  const templateId = process.env.MSG91_TEMPLATE_ID; // optional
  if(!authKey){
    // Demo mode: pretend OTP sent (real OTP is 1234 in frontend)
    return res.status(200).json({demo:true, message:'Set MSG91_AUTH_KEY to enable real OTP. Demo OTP is 1234'});
  }
  // Real MSG91 OTP via https://control.msg91.com/api/v5/otp
  try{
    const r = await fetch(`https://control.msg91.com/api/v5/otp?mobile=91${phone}&authkey=${authKey}&template_id=${templateId||''}`, {method:'POST'});
    const j = await r.json();
    return res.status(200).json(j);
  }catch(e){ return res.status(500).json({error:String(e)}); }
}
