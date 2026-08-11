# Hookstar ⭐ - Viral Hooks for Bharat
**Live Demo:** https://8000-$(cat /etc/hostname 2>/dev/null | tr -d '\n').e2b.app *(sandbox)*
**Production:** `hookstar.vercel.app` (after Vercel deploy)

### What is Hookstar?
Viral 3-second hook library for Indian creators — YouTube Shorts, Instagram Reels, Facebook Reels. Unlike Hookest (global), Hookstar is **made for Bharat**: Hindi, Bhojpuri, Tamil, Telugu, Marathi + Region (North/West/South/East).

### Features Live ✅
- 26 hooks demo + 7 filters (Platform, Language incl. Bhojpuri, Region, Category incl. Music/Dance, Style, Ease, Time)
- Full page translate: English ↔ Hindi/Bhojpuri/Tamil/Telugu/Marathi/Bengali/Gujarati/Punjabi — **hook cards also translate**
- Phone OTP login (demo 1234) + Voice Search (hi-IN) + WhatsApp Share + Copy
- Freemium: 50/day free → Pro ₹199/mo via Razorpay
- **AI Hook Generator:** Type topic → 5 viral hooks in chosen language (local demo, real via OpenAI)
- PWA install + Offline + Admin at /admin.html

### Deploy to GitHub + Vercel (1 minute)

#### 1. Push to GitHub
This repo is already `git init` + committed locally. Push to your GitHub:

```bash
# Create empty repo on github.com named "hookstar" (don't init README)
# Then run:
git remote add origin https://github.com/YOUR_USERNAME/hookstar.git
git branch -M main
git push -u origin main
```

Or use GitHub CLI (if installed):
```bash
gh repo create hookstar --public --source=. --push
```

#### 2. Deploy to Vercel (Free)
- Go to vercel.com → Add New Project → Import `hookstar` repo → Deploy
- Framework: **Other** (static) — no build needed
- Instant URL: `hookstar.vercel.app`
- Add domain: Vercel → Domains → `hookstar.in` (buy on Hostinger ₹800)

#### 3. Enable Real AI + OTP + Payments
In Vercel → Settings → Environment Variables, add:

```
OPENAI_API_KEY=sk-proj-xxxx          # for AI Generator
MSG91_AUTH_KEY=xxxx                  # for real OTP
MSG91_TEMPLATE_ID=xxxx               # optional
RAZORPAY_KEY_ID=rzp_live_xxxx
RAZORPAY_KEY_SECRET=xxxx
```

Redeploy → Done! Demo fallbacks auto-switch to real services when keys present.

**Test real integrations:**
- AI: Open AI Generator modal → type "saree under 500" → should call OpenAI if key set
- OTP: Login → Enter phone → Check phone for real OTP (instead of 1234)
- Razorpay: Click Go Pro → Real Razorpay checkout opens

### Local Dev
```bash
python3 -m http.server 8000
# open http://localhost:8000
```

### Tech
Single file `index.html` (Tailwind) + `api/*.js` (Vercel serverless) + `manifest.json` + `sw.js`. No build step.

Made with ❤️ in Dādri, UP for Bharat creators.
