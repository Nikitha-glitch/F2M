# 🆓 FREE TIER COMPLETE SETUP GUIDE

**Everything you need is completely FREE! No credit card required for basic setup.**

---

## 📋 FREE SERVICES OVERVIEW

| Service | Free Tier | Limit | Cost |
|---------|-----------|-------|------|
| **MongoDB Atlas** | ✅ Yes | 512 MB storage | FREE |
| **Node.js Hosting** | ✅ Yes (Render) | 750 hrs/month | FREE |
| **Frontend Hosting** | ✅ Yes (Vercel/Netlify) | Unlimited | FREE |
| **Email** | ✅ Yes (Gmail) | 100/day | FREE |
| **Image Storage** | ✅ Yes (ImgBB/Cloudinary) | 5000/month files | FREE |
| **Payment Testing** | ✅ Yes (Test Mode) | Unlimited test | FREE |
| **Error Tracking** | ✅ Yes (Sentry) | 5k events/month | FREE |
| **Redis Cache** | ✅ Yes (Local) | Unlimited | FREE |

---

## ✅ PHASE 1: LOCAL DEVELOPMENT (100% FREE)

### Step 1: Install MongoDB Locally
```bash
# Download from: https://www.mongodb.com/try/download/community
# Install and run MongoDB Community Edition
# Or use WSL + Docker (all free)

# Verify installation
mongod --version
```

### Step 2: Create .env File
```bash
cd backend
cp .env.example .env
```

### Step 3: Update .env for Free Development
```env
# Application
NODE_ENV=development
PORT=5000

# Database - Use local MongoDB
MONGODB_URI=mongodb://localhost:27017/farm2market

# JWT (keep as is)
JWT_SECRET=ZBUkFiRnSsRBLOB0veCl8ZSvfVwkseNe
JWT_EXPIRY=30d

# Payment - Use Test Mode (NO KEY REQUIRED FOR TESTING!)
RAZORPAY_KEY_ID=test_mode_no_key_needed
RAZORPAY_KEY_SECRET=test_mode_no_key_needed

# Email - Disabled for local testing
EMAIL_SERVICE_ENABLED=false

# Frontend
FRONTEND_URL=http://localhost:3000

# Keep all others as defaults
```

### Step 4: Run Everything Locally
```bash
# Terminal 1: Backend
cd backend
npm install
npm start
# Server on http://localhost:5000

# Terminal 2: Frontend
cd frontend
npm install
npm run dev
# Frontend on http://localhost:5173

# Terminal 3: Database (if not installed as service)
mongod
```

**Result**: Everything running locally, 100% FREE ✅

---

## 🌐 PHASE 2: CLOUD DEPLOYMENT (FREE TIER)

### Database: MongoDB Atlas (FREE)

**Setup**:
1. Visit: https://www.mongodb.com/cloud/atlas
2. Click "Sign Up" (free account)
3. Create free cluster (512 MB storage)
4. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/farm2market`
5. Add your IP to whitelist (or allow from anywhere for testing)

**Cost**: FREE forever for 512 MB

```env
# In your .env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/farm2market
```

---

### Backend: Render.com (FREE)

**Setup**:
1. Visit: https://render.com (no credit card needed)
2. Sign up with GitHub
3. Create "New Web Service"
4. Connect your GitHub repo
5. Settings:
   - Runtime: Node
   - Build: `npm install && npm run build` (or just `npm install`)
   - Start: `node backend/index.js`
   - Environment variables: Copy your .env variables

**Cost**: 
- ✅ FREE: 750 compute hours/month (enough for 24/7 small app)
- ✅ FREE: Shared CPU, 512 MB RAM
- ⚠️ Auto-sleeps after 15 min inactivity (free tier limitation)

**Alternative**: Railway.app or Replit (also free)

```
Your backend URL: https://farm2market-xxx.onrender.com
```

---

### Frontend: Vercel (FREE)

**Setup**:
1. Visit: https://vercel.com
2. Sign up with GitHub
3. Import your repository
4. Vercel auto-detects Vite/frontend setup
5. Deploy with one click
6. Add environment variables if needed

**Cost**: 
- ✅ FREE: Unlimited deployments
- ✅ FREE: 100 GB bandwidth/month
- ✅ FREE: SSL certificate included
- ✅ FREE: Automatic builds from git push

**Alternative**: Netlify.com (also free, same features)

```
Your frontend URL: https://farm2market.vercel.app
```

---

### Image Storage: ImgBB or Cloudinary (FREE)

**Option A: ImgBB** (Simplest)
1. Visit: https://imgbb.com
2. Sign up (free)
3. Get API key
4. Upload images via API

```javascript
// API endpoint
POST https://api.imgbb.com/1/upload?key=YOUR_API_KEY
// Includes: file
// Returns: download_url
```

**Option B: Cloudinary** (More features)
1. Visit: https://cloudinary.com (free tier)
2. Sign up (5 GB storage free)
3. Auto-optimize images
4. CDN included

**Cost**: 
- ImgBB: FREE tier
- Cloudinary: FREE (5 GB, 25k transformations/month)

---

### Email: Gmail SMTP (FREE)

**Setup**:
1. Create Gmail account (free): https://gmail.com
2. Enable 2-Factor Authentication
3. Generate App Password:
   - Visit: https://myaccount.google.com/apppasswords
   - Select "Mail" and "Windows Computer"
   - Copy the 16-char password

**Cost**: FREE (100 emails/day for free account)

```env
EMAIL_SERVICE_ENABLED=true
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=xxxx xxxx xxxx xxxx (16-char app password)
EMAIL_FROM=your_email@gmail.com
EMAIL_FROM_NAME=Farm2Market
```

**Limits**: 100/day during free tier (enough for testing)

---

### Payment: Razorpay Test Mode (FREE)

**No setup required!** You get test credentials automatically:

```env
# These TEST credentials are free to use unlimited times
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxxxxxx
```

**Testing**:
- Use test card: `4111 1111 1111 1111`
- Expiry: Any future date
- OTP: Any 6 digits
- Result: FREE test payments, no charges

**When going live**: You'll need to verify bank account (commission-based, not monthly)

---

### Error Tracking: Sentry (FREE)

**Setup**:
1. Visit: https://sentry.io (free account)
2. Create project (Node.js)
3. Get DSN
4. Add to backend

```env
SENTRY_DSN=https://xxxxx@xxxxx.ingest.sentry.io/xxxx
```

**Cost**: FREE tier (5,000 errors/month)

---

### Redis Caching: Self-Hosted (FREE)

**Option A: Local Redis** (Development)
```bash
# Install Redis locally (Windows/Mac/Linux)
# Download: https://redis.io/download

# Or use Docker (free)
docker run -d -p 6379:redis redis:latest
```

**Option B: Upstash** (Cloud, free tier)
1. Visit: https://upstash.com
2. Sign up (free)
3. Create Redis database (free tier: 10,000 commands/day)
4. Get connection URL

```env
REDIS_URL=redis://default:xxxxx@xxxxx.upstash.io:xxxxx
```

**Cost**: FREE (10k commands/day)

---

## 🚀 COMPLETE FREE DEPLOYMENT SUMMARY

### Development (On Your Computer)
```
├─ Backend: http://localhost:5000
├─ Frontend: http://localhost:5173
├─ Database: MongoDB local
└─ Cost: $0
```

### Production (Cloud - 100% FREE)
```
├─ Backend: https://farm2market.onrender.com (Render)
├─ Frontend: https://farm2market.vercel.app (Vercel)
├─ Database: MongoDB Atlas (512 MB free)
├─ Email: Gmail SMTP (100/day free)
├─ Images: ImgBB (free tier)
├─ Payments: Razorpay (test mode, no charges)
└─ Cost: $0 (forever free plan)
```

---

## 📊 MONTHLY COST BREAKDOWN

| Service | Free Limit | Monthly Cost |
|---------|-----------|--------------|
| MongoDB Atlas | 512 MB | $0 |
| Backend (Render) | 750 hrs | $0 |
| Frontend (Vercel) | Unlimited | $0 |
| Gmail SMTP | 100/day | $0 |
| ImgBB | Unlimited (basic) | $0 |
| Razorpay | Test mode | $0 |
| Sentry | 5k errors | $0 |
| **TOTAL** | - | **$0** |

---

## ⏰ SCALING LIMITS (When Free Tier Isn't Enough)

### If You Exceed Free Limits:

| Limit | Action | Cost |
|-------|--------|------|
| 512 MB database | Upgrade to paid tier | $57/month (1 GB) |
| 750 hrs backend | Upgrade to paid tier | $7/month |
| 100 emails/day | Use SendGrid free | $0 (500/day) |
| 5k errors/month | Upgrade Sentry | $0.95 per k events |

**Recommendation**: Stay on free tier during development. Upgrade only when you have paying users.

---

## 🔐 SECURITY FOR FREE TIER

### Do's ✅
- ✅ Keep JWT_SECRET strong (included in .env)
- ✅ Use HTTPS (included with Render/Vercel)
- ✅ Keep API keys in .env (never in code)
- ✅ Use environment variables on production
- ✅ Enable CORS only for your domain

### Don'ts ❌
- ❌ Don't expose .env anywhere
- ❌ Don't commit .env to GitHub
- ❌ Don't use weak passwords
- ❌ Don't leave test keys in production
- ❌ Don't allow MongoDB from anywhere (restrict IPs)

---

## 🎯 QUICK START (15 MINUTES)

### 1. Local Development
```bash
# Clone/setup project
cd F2M

# Create .env
cd backend
cp .env.example .env
# Edit .env - set MONGODB_URI to local

# Install & run
npm install
npm start
```

### 2. Cloud Deployment (When Ready)
```bash
# Get MongoDB Atlas connection string
# Copy to .env MONGODB_URI

# Push to GitHub
git commit -m "Ready for cloud deployment"
git push

# Connect on Render.com
# - New Web Service
# - Connect GitHub repo
# - Set MONGODB_URI env var
# - Deploy!

# Connect on Vercel.com
# - Import your repo
# - Deploy!
```

---

## 🚀 DEPLOYMENT CHECKLIST

- [ ] MongoDB Atlas account created
- [ ] Free cluster deployed (512 MB)
- [ ] Connection string obtained
- [ ] Render.com account created
- [ ] GitHub repository connected
- [ ] Environment variables added
- [ ] Backend deployed
- [ ] Vercel.com account created
- [ ] Frontend deployed
- [ ] Email service configured (optional)
- [ ] Payment test mode verified
- [ ] Custom domain configured (optional)

---

## 📞 TROUBLESHOOTING FREE TIER

### "Connection refused to MongoDB"
```bash
# Make sure MongoDB is running
mongod

# Or use MongoDB Atlas cloud version
```

### "502 Bad Gateway on Render"
```bash
# Render free tier sleeps after 15 min inactivity
# Keep-alive request in cron job fixes it
# Or upgrade to paid tier
```

### "Email not sending"
```bash
# Check Gmail app password (16 chars with spaces)
# Verify "Less secure app" setting
# Or use SendGrid free tier
```

### "Payment not working in test mode"
```bash
# Use Razorpay test credentials
# Test card: 4111 1111 1111 1111
# Any future expiry
# Any 6-digit OTP
```

---

## 💡 MONEY-SAVING TIPS

1. **Use Free Tier Services**: MongoDB Atlas, Render, Vercel all free
2. **Combine Services**: One Gmail account for all notifications
3. **Local Development**: Do everything locally first
4. **Test Before Deploy**: Verify all features work free before paying
5. **Monitor Usage**: Free tier limits are usually enough for months
6. **Lazy Load**: Only upgrade if you have real users paying

---

## ✨ FINAL SETUP COMMAND

```bash
# After all setup, verify everything works locally:
npm start

# Then test cloud deployment:
# 1. Render: Web Service deployed
# 2. Vercel: Frontend deployed
# 3. MongoDB: Cloud cluster connected
# 4. Email: SMTP configured
# 5. Payments: Test mode ready

# RESULT: Farm2Market running on free infrastructure! 🎉
```

---

## 🎓 WHAT YOU GET (FREE)

✅ Unlimited backend deployments  
✅ Unlimited frontend deployments  
✅ 512 MB database (enough for months)  
✅ 750 hours/month compute time  
✅ 100 emails/day  
✅ Test payments (no charges)  
✅ SSL/HTTPS included  
✅ CDN included  
✅ Automatic backups  
✅ Git integration  

**Everything needed to run a production-ready platform - COMPLETELY FREE!** 🚀

---

**Cost to scale Farm2Market on free tier: $0** 💰
