# Farm2Market - Direct Farmer to Supermarket Platform

A web application that connects farmers directly to supermarkets, eliminating middlemen and ensuring fair pricing for quality produce.

## Project Structure

```
F2M/
├── frontend/                    # Frontend application
│   ├── pages/                  # HTML pages
│   │   ├── index.html          # Home page
│   │   ├── auth-portal.html    # Login/Signup page
│   │   ├── farmer-login.html   # Farmer portal entry
│   │   ├── supermarket-login.html # Supermarket portal entry
│   │   ├── farmer-dashboard.html   # Farmer management page
│   │   └── supermarket-dashboard.html # Supermarket browsing page
│   └── public/                 # Static assets
│       ├── css/                # Stylesheets
│       ├── js/                 # JavaScript files
│       │   └── api-client.js   # API interaction helper
│       └── images/             # Images
│
├── backend/                     # Node.js/Express backend
│   ├── controllers/            # Request handlers
│   │   ├── authController.js
│   │   └── productController.js
│   ├── models/                 # MongoDB schemas
│   │   ├── User.js
│   │   └── Product.js
│   ├── middleware/             # Custom middleware
│   │   └── auth.js
│   ├── routes/                 # API routes
│   │   ├── auth.js
│   │   └── products.js
│   ├── index.js                # Server entry point
│   ├── package.json            # Dependencies
│   ├── .env                    # Environment variables
│   └── README.md               # Backend documentation
│
├── package.json                # Root package configuration
├── .gitignore                  # Git ignore rules
└── README.md                   # This file
```

## Features

### For Farmers
- ✅ Create account with contact and payment info
- ✅ List products with quantity and pricing
- ✅ Manage inventory (add, update, delete)
- ✅ Direct communication with supermarkets

### For Supermarkets
- ✅ Browse available products from farmers
- ✅ Search and filter products
- ✅ Sort by price and newest listings
- ✅ Direct WhatsApp contact with farmers

### General
- ✅ JWT-based authentication
- ✅ Secure password handling (bcrypt)
- ✅ MongoDB database
- ✅ Responsive design
- ✅ Real-time notifications

## Prerequisites

- **Node.js** v14 or higher
- **npm** or yarn
- **MongoDB** (local or cloud MongoDB Atlas)
- **Git** (optional)

## Installation

### 1. Install Dependencies

```bash
# Install all dependencies (root + backend)
npm run install-all

# Or manually:
npm install
cd backend
npm install
```

### 2. Configure Environment Variables

The `.env` file is already created in the `backend/` directory with default MongoDB URI and JWT secret. You can customize it:

```bash
# backend/.env
MONGODB_URI=mongodb://127.0.0.1:27017/farm2market
PORT=5000
JWT_SECRET=your_farm2market_secret_key_2026_change_in_production
NODE_ENV=development
```

**Important**: Change `JWT_SECRET` in production!

If using **MongoDB Atlas** (cloud):
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/farm2market?retryWrites=true&w=majority
```

## Running the Application

### Development Mode
```bash
# From root directory
npm run dev

# This will:
# - Start the Express backend on http://localhost:5000
# - Serve frontend files from /frontend/pages
# - API available at http://localhost:5000/api
```

### Production Mode
```bash
npm start
```

### Access the Application
- **Home**: http://localhost:5000
- **Farmer Login**: http://localhost:5000/farmer-login.html
- **Supermarket Login**: http://localhost:5000/supermarket-login.html

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (farmers only)
- `PUT /api/products/:id` - Update product (farmers only)
- `DELETE /api/products/:id` - Delete product (farmers only)

## How to Use

### As a Farmer

1. **Sign Up**
   - Go to Farmer Portal
   - Click "Sign Up"
   - Fill in details (name, contact, password, optional: UPI, address, pincode)
   - Click "Create Account"

2. **Add Products**
   - Login to Farmer Dashboard
   - Fill in product name, quantity, price, description
   - Click "Add Product"
   - Products appear in your list

3. **Manage Products**
   - View all your listed products
   - Edit or delete products as needed
   - Check supermarket contacts on orders

### As a Supermarket

1. **Sign Up**
   - Go to Supermarket Portal
   - Click "Sign Up"
   - Fill in details (supermarket name, contact, password, optional: UPI, address, pincode)
   - Click "Create Account"

2. **Browse Products**
   - View all available products from farmers
   - Search by product name
   - Sort by price or newest listings
   - See farmer contact information

3. **Contact Farmers**
   - Click "Contact Farmer" button
   - Opens WhatsApp chat with farmer
   - Discuss quantity, delivery, payment details

## Technology Stack

### Frontend
- HTML5
- CSS3 (responsive design)
- Vanilla JavaScript (ES6+)
- LocalStorage for authentication tokens

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Password**: bcryptjs
- **CORS**: Express CORS middleware
- **Security**: Helmet.js

### Deployment Ready
- Environment variable support
- CORS configuration
- Static file serving
- Error handling

## File Descriptions

### Frontend Files
- **index.html** - Home page with features overview
- **auth-portal.html** - Unified login/signup page
- **farmer-dashboard.html** - Product management for farmers
- **supermarket-dashboard.html** - Product browsing for supermarkets
- **api-client.js** - Reusable API utility class

### Backend Files
- **index.js** - Server setup and routes
- **authController.js** - Signup/login logic
- **productController.js** - Product CRUD operations
- **auth.js** - JWT verification middleware
- **User.js** - User database schema
- **Product.js** - Product database schema

## Customization

### Change Colors
Edit CSS in HTML files or create `frontend/public/css/style.css`:
- Green theme: Primary color is #4CAF50 (farmers)
- Blue theme: Primary color is #1976d2 (supermarkets)

### Add Features
- **Orders**: Create order management system
- **Ratings**: Add farmer/supermarket ratings
- **Payments**: Integrate payment gateway (Razorpay, Stripe)
- **Analytics**: Add dashboard insights

## Troubleshooting

### Port Already in Use
```bash
# Change PORT in backend/.env to different port (e.g., 5001)
PORT=5001
```

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- For MongoDB Atlas, check connection string in `.env`
- Verify IP whitelist in MongoDB Atlas

### API Not Responding
- Check backend console for errors
- Verify API endpoints in browser DevTools
- Clear browser cache and localStorage

### Login Issues
- Check `.env` JWT_SECRET is set
- Verify user exists in MongoDB
- Check browser LocalStorage for token

## Security Notes

- **Never commit `.env` with real credentials**
- Use strong JWT_SECRET in production
- Validate all inputs on backend
- Use HTTPS in production
- Rate limit API endpoints
- Add CSRF protection for production

## Next Steps

1. **Testing**: Add unit tests for controllers
2. **Deployment**: Deploy to Heroku, AWS, or DigitalOcean
3. **Improvements**:
   - Add product images
   - Implement order tracking
   - Add payment integration
   - Mobile app development

## Support

For issues or questions:
1. Check browser console for errors
2. Check backend terminal logs
3. Verify MongoDB connection
4. Check `.env` configuration

## License

MIT License - Feel free to use and modify

---

**Happy Farming! 🌾**
