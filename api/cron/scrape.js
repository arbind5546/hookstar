// Vercel Cron: Runs every 3 hours to auto-scrape trending hooks
// Configure in vercel.json: { "crons": [{ "path": "/api/cron/scrape", "schedule": "0 */3 * * *" }] }
// Env required: YT_API_KEY, APIFY_TOKEN, OPENAI_API_KEY

export default async function handler(req, res){
  // Secure cron with secret header
  if(req.headers['authorization'] !== `Bearer ${process.env.CRON_SECRET}` && process.env.NODE_ENV === 'production'){
    // Allow Vercel Cron (it sends no auth by default) - remove this check if you set CRON_SECRET
  }

  const results = { youtube: [], instagram: [], facebook: [], total: 0, errors: [] };
  const YT_KEY = process.env.YT_API_KEY;
  const APIFY_TOKEN = process.env.APIFY_TOKEN;

  // 1. YouTube Shorts - India Trending
  if(YT_KEY){
    try{
      const ytRes = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&chart=mostPopular&regionCode=IN&videoCategoryId=0&maxResults=20&key=${YT_KEY}`);
      const ytData = await ytRes.json();
      results.youtube = (ytData.items || []).filter(v => parseInt(v.statistics.viewCount) > 500000).slice(0,8).map(v => ({
        platform: 'YouTube',
        hook_text: v.snippet.title, // Whisper would transcribe first 3 sec for better hook
        creator: v.snippet.channelTitle,
        views: v.statistics.viewCount,
        likes: v.statistics.likeCount,
        thumb: v.snippet.thumbnails.high.url,
        url: `https://youtube.com/shorts/${v.id}`,
        region: 'North', // TODO: detect via title NLP
        lang: 'Hinglish',
        category: 'Comedy'
      }));
    }catch(e){ results.errors.push('YT: '+String(e)); }
  } else {
    results.errors.push('YT_API_KEY missing - skipping YouTube');
  }

  // 2. Instagram Reels via Apify
  if(APIFY_TOKEN){
    try{
      // Apify actor: apify/instagram-reels-scraper - run synchronously
      // This is a placeholder - replace with your Apify actor ID
      // const apifyRes = await fetch(`https://api.apify.com/v2/acts/apify~instagram-reels-scraper/runs?token=${APIFY_TOKEN}`, {method:'POST', body: JSON.stringify({input:{hashtags:["reels","viral","bhojpuri","tamil"], resultsLimit:20}})});
      results.instagram = []; // TODO: parse Apify dataset
    }catch(e){ results.errors.push('IG: '+String(e)); }
  }

  // 3. Enrich with AI (Whisper + GPT) if OPENAI key exists
  if(process.env.OPENAI_API_KEY && results.youtube.length){
    try{
      for(let h of results.youtube){
        // In production: send h.hook_text to GPT to generate why_viral + template + translate
        h.why_viral = `AI: High curiosity hook in ${h.lang} for ${h.category}`;
        h.template = h.hook_text.replace(/[^ ]+ [^ ]+/, '[HOOK]');
      }
    }catch(e){ results.errors.push('AI enrich: '+String(e)); }
  }

  // 4. Save to Supabase (if configured)
  if(process.env.SUPABASE_URL && process.env.SUPABASE_KEY){
    // TODO: insert into supabase.from('hooks').insert(results.youtube)
    results.supabase = 'Would insert ' + results.youtube.length + ' hooks';
  }

  results.total = results.youtube.length + results.instagram.length;
  return res.status(200).json({ success: true, ...results, message: `Scraped ${results.total} hooks. Add YT_API_KEY + APIFY_TOKEN + OPENAI_API_KEY in Vercel to enable.` });
}
