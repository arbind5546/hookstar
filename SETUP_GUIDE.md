# Hookstar - Complete Setup Guide (GitHub + MSG91 + Razorpay + YouTube Scraper)

You said YES to all — here's step-by-step for each. Total time: ~15 minutes.

---

## 1. Push to GitHub (2 min)

### Option A: With GitHub Website (Easiest, no token)
1. Go to **github.com → New Repository** → Name: `hookstar` → Public → **DO NOT check "Add README"** → Create
2. You will see "Quick setup" page. Copy the HTTPS URL: `https://github.com/YOUR_USERNAME/hookstar.git`
3. In this workspace, run (replace YOUR_USERNAME):

```bash
git remote add origin https://github.com/YOUR_USERNAME/hookstar.git
git branch -M main
git push -u origin main
```
If it asks for password → use your GitHub password (or token below).

### Option B: With Personal Access Token (Recommended, more secure)
1. Go to **github.com → Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token**
2. Note: `Hookstar Deploy` → Expiration: 30 days → Check `repo` → Generate → **COPY TOKEN** (starts with `ghp_...`)
3. In workspace, run:

```bash
git remote add origin https://ghp_XXXXXXXX@github.com/YOUR_USERNAME/hookstar.git
git push -u origin main
```
Replace `ghp_XXXXXXXX` with your token. Token is password, username is your GitHub username.

**Already done locally:** `git log` shows 2 commits ready. Just push!

---

## 2. Deploy to Vercel (1 min)

1. Go to **vercel.com → Add New → Project → Import Git Repository** → Select `hookstar` → **Deploy**
2. Framework Preset: **Other** (since it's static) → Deploy
3. You get: `https://hookstar.vercel.app` (live!)
4. To add custom domain: Vercel → Settings → Domains → Add `hookstar.in` → Follow DNS instructions (Hostinger/GoDaddy: add CNAME)

---

## 3. Real OTP via MSG91 (3 min) — For Phone Login

**Why MSG91?** Cheapest in India, ₹0.18/SMS, free 100 SMS. Used by Flipkart.

**Steps:**
1. Go to **msg91.com → Signup** → Verify mobile
2. Go to **Dashboard → API → Auth Key** → Copy `Auth Key` (e.g., `401234Az...`)
3. Go to **OTP → Create Template** → Name: `Hookstar OTP` → Content: `Your OTP for Hookstar is ##OTP##. Valid for 5 min.` → Submit → Get `Template ID` (e.g., `64d...`)
4. In **Vercel → Your Project → Settings → Environment Variables**, add:

```
MSG91_AUTH_KEY=401234Az...
MSG91_TEMPLATE_ID=64d...
```

5. Redeploy (Vercel → Deployments → Redeploy)

**Test:** Open Hookstar → Login → Enter 98765xxxxx → Real OTP via SMS (instead of demo 1234).

**Demo fallback:** If no keys, app still works with OTP `1234` for testing.

**Cost:** Free 100 SMS, then ₹500 for 3000 SMS.

---

## 4. Real Payments via Razorpay (3 min) — For Pro ₹199/mo

1. Go to **razorpay.com → Sign Up** → KYC (PAN, Aadhaar, Bank) — takes 1 day for activation, but **Test Mode works instantly**
2. Go to **Dashboard → Settings → API Keys → Generate Test Key** → Copy `Key ID` (`rzp_test_...`) and `Key Secret`
3. For **Live** (after KYC): Generate Live Key (`rzp_live_...`)
4. In **Vercel → Environment Variables**, add:

```
RAZORPAY_KEY_ID=rzp_test_xxxxx
RAZORPAY_KEY_SECRET=xxxxx
```

5. Redeploy. Test: Click `Go Pro ₹199` → Real Razorpay checkout opens → Pay with test card `4111 1111 1111 1111`.

**After Test, switch to Live keys for real money.**

**Fees:** Razorpay takes 2% per payment (₹4 on ₹199).

---

## 5. YouTube Auto-Scraper (3 min) — Every 3 Hours

1. Go to **console.cloud.google.com → New Project** → Name: `Hookstar` → Create
2. **APIs & Services → Enable APIs → Search "YouTube Data API v3" → Enable**
3. **Credentials → Create Credentials → API Key → Copy** (`AIza...`)
4. **Restrict Key:** API restrictions → Select `YouTube Data API v3` → Save
5. In **Vercel → Environment Variables**, add:

```
YT_API_KEY=AIza...
CRON_SECRET=hookstar_secret_123  # any random string
```

6. Also set `vercel.json` cron is already configured (`0 */3 * * *` = every 3 hours). Vercel will auto-run `/api/cron/scrape`.

**Test:** Visit `https://hookstar.vercel.app/api/cron/scrape` → Should return JSON with YouTube hooks.

**Cost:** YouTube API free: 10,000 units/day (~200 scrapes/day free).

---

## 6. Optional: Instagram + AI

- **Instagram:** Get **Apify** token at apify.com → Add `APIFY_TOKEN` to Vercel. Actor: `apify/instagram-reels-scraper` ($49/mo).
- **AI Generator:** Get **OpenAI** key at platform.openai.com → Add `OPENAI_API_KEY` to Vercel. Enables real GPT-4o-mini generation (already coded in `/api/generate.js`).

---

## Quick Checklist

- [ ] GitHub repo `hookstar` created & pushed
- [ ] Vercel deployed → `hookstar.vercel.app` live
- [ ] MSG91 keys added → Real OTP working
- [ ] Razorpay keys added → Real Pro payments
- [ ] YT_API_KEY added → Cron scraping every 3h
- [ ] (Optional) OpenAI + Apify for full automation

**Need help?** Tell me which step you are stuck on, I'll walk you through with screenshots.

**Want me to do it for you?** Share your GitHub username + I'll generate exact `git push` command for you.
