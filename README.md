# DesiHook - Full App - Deployed

**Live URL (Python server in sandbox):** https://8000-<sandbox>.e2b.app
**Vercel Deploy (Recommended for production):**

### Deploy to Vercel in 1 minute (Free)
1. Push this folder to GitHub
2. Go to vercel.com → Add New Project → Import GitHub repo
3. Framework preset: Other (static) → Deploy
4. Done! You get `desihook.vercel.app`. Add custom domain later (hookbharat.com)

### Features Implemented ✅
- Pure English UI + Translate to 8 languages (Hindi, Bhojpuri, Tamil, Telugu, Marathi, Bengali, Gujarati, Punjabi) — entire page + hook cards translate
- 7 Filters: Platform (YT/IG/FB), Language (with Bhojpuri NEW), Region (North/West/South/East/Central/Northeast), Category (Music NEW, Dance NEW), Style, Ease, Time
- 26 real Indian hooks with Bhojpuri, Music, Dance examples
- Phone OTP Auth (demo OTP 1234) - no password, Bharat-friendly
- Voice Search (hi-IN via Web Speech API)
- WhatsApp Share + Copy Link on every hook
- Freemium: 50 hooks/day free, Pro ₹199/mo (localStorage demo, replace with Stripe/Razorpay)
- PWA: Install to Home Screen + offline caching (manifest.json + sw.js)
- Admin panel at /admin.html for manual curation + auto-scraper status
- Auto-scraper architecture documented (YouTube Data API + Apify + Whisper + GPT-4o)
- PWA, responsive, low-data friendly

### Auto-Scraper Setup (After Vercel deploy)
Set in Vercel → Env Vars:
- YT_API_KEY
- APIFY_TOKEN
- OPENAI_API_KEY
Cron: Vercel Crons → `api/cron/scrape.js` every 3 hours

### Next Action for You
1. Choose final name: DesiHook vs HookBharat (see APP_NAMES.md)
2. Buy domain (GoDaddy/Hostinger ₹800)
3. Hook Vercel to domain
4. Replace demo OTP with real OTP via MSG91 / Firebase Auth
5. Replace Razorpay test with live for Pro

All code is in /home/user/index.html (single file, easy to maintain) + /admin.html + /manifest.json + /sw.js
