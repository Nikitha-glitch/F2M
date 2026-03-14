# ⚡ FREE TIER QUICK REFERENCE

**Everything you need - NO COST, NO CREDIT CARD REQUIRED** 🆓

---

## 🚀 START IN 30 MINUTES

### Step 1: Local Development (15 min)
```bash
# 1. Clone/navigate to project
cd F2M

# 2. Install dependencies
npm install
cd frontend && npm install
cd ../backend && npm install

# 3. Create .env from template
cp .env.example .env

# 4. Start everything
npm start  # Runs backend only
# Open another terminal:
cd frontend && npm run dev  # Runs frontend
```

**Result**: 
- Backend: http://localhost:5000
- Frontend: http://localhost:5173
- Database: Local (auto-created)

---

## 📊 FREE SERVICE QUICK LINKS

| What? | Provider | Link | Free Limit |
|-------|----------|------|-----------|
| **Database** | MongoDB Atlas | https://mongodb.com/cloud/atlas | 512 MB |
| **Backend** | Render | https://render.com | 750 hrs/mo |
| **Frontend** | Vercel | https://vercel.com | Unlimited |
| **Email** | Gmail | https://gmail.com | 100/day |
| **Images** | ImgBB | https://imgbb.com | Unlimited |
| **Payments** | Razorpay Test | https://dashboard.razorpay.com | Free tests |
| **Errors** | Sentry | https://sentry.io | 5k/mo |

---

## 💻 LOCAL SETUP COMMANDS

```bash
# Install Node.js (free) from https://nodejs.org

# Install MongoDB (free) from https://mongodb.com/try/download/community
# Or use Docker (free):
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Navigate to project
cd F2M

# Install backend
cd backend
npm install

# Create .env
cp .env.example .env
# Edit .env and set:
# MONGODB_URI=mongodb://localhost:27017/farm2market

# Start backend
npm start
# ✅ Server running on http://localhost:5000

# In new terminal - Install frontend
cd frontend
npm install

# Start frontend
npm run dev
# ✅ Frontend running on http://localhost:5173

# Test it
# Open http://localhost:5173 in your browser
# Create account (will save to local MongoDB)
```

---

## 🔗 CLOUD DEPLOYMENT CHECKLIST

### Phase 1: Get Free Accounts (10 min)
- [ ] MongoDB Atlas account (https://mongodb.com/cloud/atlas)
- [ ] Render account (https://render.com)
- [ ] Vercel account (https://vercel.com)
- [ ] Gmail account (or use existing)
- [ ] ImgBB account (https://imgbb.com)

### Phase 2: Configure Services (10 min)
- [ ] Create MongoDB Atlas cluster (free tier)
- [ ] Get MongoDB connection string
- [ ] Create ImgBB account, get API key
- [ ] Create Gmail app password
- [ ] Push code to GitHub

### Phase 3: Deploy Backend (5 min)
- [ ] Connect Render to GitHub repo
- [ ] Set environment variables in Render
- [ ] Deploy
- [ ] Copy backend URL

### Phase 4: Deploy Frontend (5 min)
- [ ] Connect Vercel to GitHub repo
- [ ] Update FRONT_END_URL in .env
- [ ] Deploy
- [ ] Copy frontend URL

**Result**: Your app is live on free cloud! 🎉

---

## 🆓 ZERO COST SERVICES EXPLAINED

### MongoDB Atlas (512 MB - FREE)
```
- No credit card needed
- 512 MB storage (enough for 10k+ records)
- Auto-backups included
- SSL connection included
- Upgrade only when you hit limit (~$57/mo)
```

### Render (750 hrs/month - FREE)
```
- Free tier: 750 compute hours/month
- Enough for 24/7 small app (~31 days)
- Auto-sleeps after 15 min inactivity
- Upgrade when needed (~$7/mo)
```

### Vercel (Unlimited - FREE)
```
- Unlimited deployments
- 100 GB bandwidth/month
- SSL included
- Custom domains supported
- No upgrade needed even at scale
```

### Gmail SMTP (100/day - FREE)
```
- Send emails via Gmail
- 100 per day for free account
- Use app password (16 chars)
- Upgrade to Google Workspace if needed
```

### ImgBB (Unlimited - FREE)
```
- Upload images for free
- No bandwidth limits
- Free tier never expires
- Simple API
```

### Razorpay (Test Mode - FREE)
```
- Test unlimited fake payments
- No charges, ever
- Live mode optional when you need real payments
- Commission-based (1-3%), not monthly
```

---

## 🧪 TEST YOUR SETUP

### Test Backend
```bash
# Open browser console (F12)
# Run this command:
fetch('http://localhost:5000/api/products')
  .then(r => r.json())
  .then(console.log)

# You should see product list ✅
```

### Test Database
```bash
# Open MongoDB Compass (free GUI)
# Connect to: mongodb://localhost:27017
# You should see "farm2market" database ✅
```

### Test Frontend
```
Open: http://localhost:5173
Try signup
Try login
Should work ✅
```

---

## 🚀 WHEN SCALING UP

### When do you need to upgrade?

| Metric | Free Limit | Action |
|--------|-----------|--------|
| Database | 512 MB | Upgrade MongoDB (~$57/mo) |
| Backend | 750 hrs/mo | Upgrade Render (~$7/mo) |
| Emails | 100/day | Use SendGrid free (~500/day) |
| Image uploads | No limit | Keep ImgBB free |
| Frontend | Unlimited! | Never upgrade Vercel |

**Pro Tip**: Stay on free tier as long as possible. Upgrade only when you have paying customers!

---

## 🎯 WHAT TO DO RIGHT NOW

### For Development (Recommended - 30 min)
1. Install Node.js
2. Install MongoDB locally
3. Run `npm install` in root, frontend, backend
4. Set `MONGODB_URI=mongodb://localhost:27017/farm2market` in .env
5. Run `npm start` in backend
6. Run `npm run dev` in frontend
7. Test at http://localhost:5173

### For Testing (Optional - 20 min)
1. Create MongoDB Atlas cluster
2. Create Render account
3. Create Vercel account
4. Deploy backend to Render
5. Deploy frontend to Vercel

---

## 📞 TROUBLESHOOTING (Free Tier)

### "Can't connect to MongoDB"
```bash
# Make sure MongoDB is running
mongod

# Or use MongoDB Atlas cloud version
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/farm2market
```

### "Port 5000 already in use"
```bash
# Change port in .env
PORT=5001

# Then start again
npm start
```

### "Vercel deployment fails"
```bash
# Make sure frontend folder has package.json
# Make sure you have node_modules installed
# Check build command in vercel.json
```

### "Email not sending"
```bash
# Use 16-char Gmail app password (not your Gmail password)
# Get it from: https://myaccount.google.com/apppasswords
# Must have 2-factor auth enabled
```

### "Images not uploading"
```bash
# Add ImgBB API key to .env
# Set IMAGES_ENABLED=true
# Then test upload
```

---

## 💡 MONEY SAVING HACKS

1. **Use Free Tools**: GitHub, VS Code, Git - all free
2. **Test Locally First**: Never deploy broken code to cloud
3. **Use CDNs**: Vercel/Cloudinary include CDN (free)
4. **Monitor Usage**: Check free tier dashboards monthly
5. **Combine Services**: Send emails from one Gmail account
6. **Batch Operations**: Don't make unnecessary API calls
7. **Cache Properly**: Use Redis to reduce DB hits
8. **Compress Images**: Reduce storage needs
9. **Lazy Load**: Load data only when needed
10. **Delete Old Data**: Keep database lean

---

## ✅ FINAL CHECKLIST

Before you start building:
- [ ] Node.js installed
- [ ] MongoDB installed locally OR MongoDB Atlas account
- [ ] Project dependencies installed (npm install)
- [ ] .env file created with MONGODB_URI set
- [ ] Backend starts without errors (npm start)
- [ ] Frontend starts without errors (npm run dev)
- [ ] Can view landing page on http://localhost:5173
- [ ] Can create account
- [ ] Can login
- [ ] Browser console has no errors

**All checked?** You're ready to build! 🚀

---

## 🎉 You Now Have

✅ Development environment (100% free)  
✅ Production infrastructure ready (100% free)  
✅ No monthly costs (forever!)  
✅ Unlimited scaling potential  
✅ Professional setup  

**Cost**: $0  
**Time to setup**: 30 minutes  
**Professionalism**: 100%  

**Start building!** 🌾💪

---

**Questions? Check `FREE_TIER_SETUP_GUIDE.md` for detailed instructions**
