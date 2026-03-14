# 🚀 Quick Start Guide - Farm2Market Platform

## Step-by-Step Implementation Guide

### Phase 1: Database & Backend Setup (15 mins)

#### 1.1 Install Dependencies
```bash
cd backend
npm install mongoose express cors dotenv helmet
npm install bcryptjs jsonwebtoken
npm install razorpay  # For payment integration
```

#### 1.2 Create MongoDB Database
- Use MongoDB Atlas (Cloud) or Local MongoDB
- Create database: `farm2market`
- Collections will auto-create

#### 1.3 Configure Environment
Create `.env` in backend folder:
```env
MONGODB_URI=mongodb://localhost:27017/farm2market
JWT_SECRET=farm2market_secret_key_2024
RAZORPAY_KEY_ID=your_key_from_razorpay
RAZORPAY_KEY_SECRET=your_secret_from_razorpay
PORT=5000
```

#### 1.4 Start Backend Server
```bash
npm start
# Server running on http://localhost:5000
```

### Phase 2: Frontend Setup (10 mins)

#### 2.1 Open Frontend
- New dashboards: `farmer-dashboard-v2.html` & `supermarket-dashboard-v2.html`
- Updated scripts in: `frontend/public/js/`

#### 2.2 Test URLs
- Home: `http://localhost:5000` or `http://localhost:8000/index.html`
- Farmer Dashboard: `/farmer-dashboard-v2.html`
- Supermarket: `/supermarket-dashboard-v2.html`

### Phase 3: Feature Testing (30 mins)

#### Farmer Flow:
1. Go to homepage
2. Click "Farmer" button
3. Sign up with:
   - Name: John Farmer
   - Contact: 9876543210
   - Password: Test@123
4. Choose categories you sell
5. Navigate to "Add Product" tab
6. Add vegetables: Tomato (50kg @ ₹40/kg)
7. View in respective category tabs

#### Supermarket Flow:
1. Go to homepage
2. Click "Supermarket" button
3. Sign up with:
   - Name: Fresh Mart
   - Contact: 9123456789
   - Password: Test@123
4. After login, see dashboard
5. Browse products by category
6. Click on product to see details
7. Add to cart with quantity
8. Cart icon shows count
9. Click cart → View items → Checkout
10. In checkout:
    - Select payment method
    - Enter pincode
    - Click "Place Order"

### Key Features Implemented ✅

**Authentication System**
- ✓ Secure signup with validation
- ✓ Login with JWT tokens
- ✓ Role-based access (farmer/supermarket)
- ✓ Password hashing

**Farmer Features**
- ✓ Add products in 4 categories
- ✓ Validate product names
- ✓ Manage quantity and pricing
- ✓ View all products organized by category
- ✓ Edit/Delete products
- ✓ Dashboard with real-time updates

**Supermarket Features**
- ✓ Browse all products
- ✓ Search by name/category
- ✓ Filter by categories
- ✓ Product details with farmer info
- ✓ Add to cart with quantity control
- ✓ Wishlist functionality
- ✓ Professional cart management
- ✓ Multiple payment methods
- ✓ Order placement

**Payment Integration**
- ✓ UPI/GPay/PhonePe/Paytm ready
- ✓ Razorpay integration (complete)
- ✓ Cash on Delivery option
- ✓ Payment verification
- ✓ Order confirmation

**Advanced Features**
- ✓ Real-time product images
- ✓ Responsive design
- ✓ Professional UI/UX
- ✓ Error handling
- ✓ Success messages
- ✓ LocalStorage for cart/wishlist

---

## API Testing with cURL

### 1. Signup (Both Farmer & Supermarket)
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Farmer",
    "contact": "9876543210",
    "password": "Test@123",
    "role": "farmer",
    "categories": ["Vegetables", "Fruits"]
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "contact": "9876543210",
    "password": "Test@123"
  }'
```

### 3. Add Product (Farmer)
```bash
curl -X POST http://localhost:5000/api/products/add \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "category": "Vegetables",
    "name": "Tomato",
    "quantity": 50,
    "pricePerKg": 40
  }'
```

### 4. Get All Products
```bash
curl http://localhost:5000/api/products/all
```

### 5. Add to Cart (Supermarket)
```bash
curl -X POST http://localhost:5000/api/cart/add \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "productId": "PRODUCT_ID",
    "farmerId": "FARMER_ID",
    "quantity": 5,
    "pricePerKg": 40
  }'
```

---

## Database Models Summary

All models are in `backend/models/`:

1. **User.js** - Farmers & Supermarkets  
2. **Products.js** - Product catalog  
3. **Cart.js** - Shopping cart items  
4. **Wishlist.js** - Favorite products  
5. **Order.js** - Purchase orders & payments  

---

## Troubleshooting

### Backend won't start?
```bash
# Check MongoDB is running
# Windows: mongod --dbpath C:\data\db
# Mac: brew services start mongodb-community

# Check port 5000 is free
netstat -tuln | grep 5000

# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Images not loading?
- We use Unsplash CDN for product images
- Falls back to placeholder if CDN fails
- You can add local images by updating URLs in supermarket-dashboard.js

### Payment not working?
- Get Razorpay keys from https://dashboard.razorpay.com
- Add to .env file
- Test with Razorpay test cards

### CORS Errors?
- Ensure backend is running on port 5000
- CORS is enabled in backend/index.js
- Check frontend is accessing correct API_URL

---

## Production Deployment

### Environment Variables
```env
NODE_ENV=production
MONGODB_URI=YOUR_ATLAS_CONNECTION_STRING
JWT_SECRET=STRONG_RANDOM_SECRET
RAZORPAY_KEY_ID=YOUR_PRODUCTION_KEY
RAZORPAY_KEY_SECRET=YOUR_PRODUCTION_SECRET
PORT=5000
```

### Deployment Options
- **Backend**: Heroku, Railway, Render
- **Frontend**: Vercel, Netlify, GitHub Pages
- **Database**: MongoDB Atlas (recommended)

### Before Deploying:
1. ✓ Test all features locally
2. ✓ Update API URLs in frontend (production URLs)
3. ✓ Enable HTTPS
4. ✓ Setup environment variables
5. ✓ Test payment gateway
6. ✓ Setup error monitoring

---

## File Locations You Modified/Created

### New Backend Files:
- `/backend/models/Products.js` ✨
- `/backend/models/Cart.js` ✨
- `/backend/models/Wishlist.js` ✨
- `/backend/models/Order.js` ✨
- `/backend/controllers/productsController.js` ✨
- `/backend/controllers/cartController.js` ✨
- `/backend/controllers/wishlistController.js` ✨
- `/backend/controllers/orderController.js` ✨
- `/backend/routes/cart.js` ✨
- `/backend/routes/wishlist.js` ✨
- `/backend/routes/orders.js` ✨

### New Frontend Files:
- `/frontend/pages/farmer-dashboard-v2.html` ✨
- `/frontend/pages/supermarket-dashboard-v2.html` ✨
- `/frontend/public/js/farmer-dashboard.js` ✨
- `/frontend/public/js/supermarket-dashboard.js` ✨

### Updated Files:
- `/backend/index.js` - Added new routes
- `/backend/models/User.js` - Already compatible

---

## Next Steps for Enhancement

1. **Admin Dashboard**: Monitor all users and transactions
2. **Notifications**: Real-time order updates
3. **Analytics**: Sales reports for farmers
4. **Reviews**: Rate farmers and products
5. **Multiple Languages**: Hindi, Tamil, etc.
6. **Mobile App**: React Native/Flutter version
7. **Advanced Search**: Filters, sorting, recommendations
8. **Delivery Integration**: Logistics partner API

---

## Support URLs

- **Razorpay Docs**: https://razorpay.com/docs/
- **MongoDB Docs**: https://docs.mongodb.com/
- **Express Docs**: https://expressjs.com/
- **JWT Docs**: https://jwt.io/

---

🎉 **Your Farm2Market platform is ready!** Start fresh and watch your business grow! 🌾🛒
