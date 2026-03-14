# Quick Start Guide - Farm2Market

Get the website up and running in 5 minutes!

## Step 1: Install Dependencies (1 minute)
```bash
# Navigate to project root
cd C:\Users\SATHWIK\OneDrive\Desktop\F2M

# Install all dependencies
npm run install-all
```

## Step 2: Start Backend (1 minute)
```bash
# From root directory
npm run dev

# You should see:
# Connected to MongoDB
# Server running on http://localhost:5000
```

## Step 3: Open in Browser (1 minute)
Visit: **http://localhost:5000**

## Step 4: Test the Platform

### Test Farmer Account
1. Click "🚜 Farmer Portal"
2. Click "Sign Up"
3. Fill in:
   - Name: Test Farmer
   - Contact: 9999999999
   - Password: test123
   - Confirm: test123
   - Address: Test Farm
   - Pincode: 100000
4. Click "Create Account"
5. Add a product:
   - Name: Tomatoes
   - Quantity: 100
   - Price: 40
   - Description: Fresh tomatoes
6. Click "Add Product"

### Test Supermarket Account
1. Go back to home (click logo)
2. Click "🏪 Supermarket Portal"
3. Click "Sign Up"
4. Fill in:
   - Name: Test Supermarket
   - Contact: 8888888888
   - Password: test123
   - Confirm: test123
   - Address: Test Market
   - Pincode: 200000
5. Click "Create Account"
6. You'll see the farmer's products!
7. Click "Contact Farmer" to open WhatsApp

## Project Structure Created

```
✅ frontend/pages/           (HTML pages)
✅ frontend/public/js/       (API client)
✅ frontend/public/css/      (Future CSS files)
✅ frontend/public/images/   (Future images)
✅ backend/                  (Express API)
✅ backend/.env              (Configuration)
✅ package.json              (Root config)
✅ .gitignore               (Git ignore)
✅ README.md                (Full documentation)
```

## Key Files Updated

### Frontend
- `frontend/pages/index.html` - Home page
- `frontend/pages/auth-portal.html` - Login/Signup
- `frontend/pages/farmer-dashboard.html` - Farmer management
- `frontend/pages/supermarket-dashboard.html` - Supermarket browsing
- `frontend/public/js/api-client.js` - API helper

### Backend
- `backend/index.js` - Updated to serve frontend
- `backend/package.json` - Added dependencies
- `backend/.env` - Configuration (already existed)

## Common Commands

```bash
# Start development server
npm run dev

# Start production server
npm start

# Use with nodemon (auto-restart)
cd backend
npm run dev

# View MongoDB data
# Use MongoDB Compass or:
# mongosh
# use farm2market
# db.users.find()
# db.products.find()
```

## Next: Customization Options

### Change Colors
Edit HTML files, look for color codes:
- `#4CAF50` = Green (farmer theme)
- `#1976d2` = Blue (supermarket theme)

### Add More Features
1. **Product Images**: Add file upload to products
2. **Ratings**: Add review system
3. **Orders**: Track customer orders
4. **Payments**: Integrate Razorpay/Stripe

### Deploy to Production
1. Heroku: `git push heroku main`
2. AWS: Use EC2 + RDS
3. DigitalOcean: Use App Platform

## Troubleshooting

**Port 5000 in use?**
```bash
# Edit backend/.env
PORT=5001
```

**MongoDB not connecting?**
```bash
# Make sure MongoDB is running
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in backend/.env
```

**Getting 404 on routes?**
- Backend must be running (npm run dev)
- Check browser console for API errors
- Verify ports match in API client

## What's Next?

1. ✅ Test farmer signup and product listing
2. ✅ Test supermarket browsing
3. ✅ Verify WhatsApp contact links work
4. 📝 Add product images
5. 📝 Add order management
6. 📝 Deploy to production

## Need Help?

Check README.md for full documentation!

---

**You're all set! Happy coding! 🎉**
