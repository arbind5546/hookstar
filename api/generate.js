// Vercel Serverless: POST /api/generate -> uses OpenAI to generate 5 hooks
// Set OPENAI_API_KEY in Vercel Env Vars
export default async function handler(req, res){
  if(req.method!=='POST') return res.status(405).json({error:'POST only'});
  const {topic, lang, cat} = req.body || {};
  if(!topic) return res.status(400).json({error:'topic required'});
  const apiKey = process.env.OPENAI_API_KEY;
  if(!apiKey){
    // Fallback: return local templates (demo mode)
    return res.status(200).json({demo:true, hooks: null});
  }
  try{
    const prompt = `You are Hookstar AI for Indian creators (YouTube Shorts, Instagram Reels, Facebook). Generate 5 viral first-3-second hooks for topic "${topic}" in language "${lang}" category "${cat}". Each hook should be short, scroll-stopping, with curiosity/shock. Return JSON array of objects {text, why, template}. Keep ${lang} language.`;
    const r = await fetch('https://api.openai.com/v1/chat/completions', {
      method:'POST',
      headers:{'Content-Type':'application/json','Authorization':`Bearer ${apiKey}`},
      body: JSON.stringify({model:'gpt-4o-mini', messages:[{role:'user', content: prompt}], temperature:0.8})
    });
    const j = await r.json();
    const content = j.choices?.[0]?.message?.content || '[]';
    const hooks = JSON.parse(content.match(/\[.*\]/s)?.[0] || '[]');
    return res.status(200).json({hooks});
  }catch(e){
    return res.status(200).json({error: String(e), hooks: null});
  }
}
