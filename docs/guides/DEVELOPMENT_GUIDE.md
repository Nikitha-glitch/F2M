# 🌾 Farm2Market - Complete E-Commerce Platform

A professional-grade farm-to-market platform connecting farmers with supermarkets for direct product sales.

## ✨ Features

### 🚜 Farmer Portal
- **User Authentication**: Secure signup/login with password validation
- **Multi-Category Product Management**:
  - 🥦 Vegetables (Tomato, Potato, Onion, Carrot, etc.)
  - 🥬 Leafy Vegetables (Spinach, Coriander, Mint, etc.)
  - 🍎 Fruits (Apple, Banana, Mango, Grapes, etc.)
  - 🥛 Dairy Products (Milk, Curd, Paneer, Cheese, etc.)
- **Product Operations**:
  - Add products with quantity and price per kg
  - Real-time product validation
  - Update and delete existing products
  - View all products by category
- **Dashboard**: Clean, intuitive interface with organized categories

### 🛒 Supermarket Portal
- **User Authentication**: Secure signup/login
- **Shopping Features**:
  - 🔍 Advanced search by product name and category
  - 📂 Browse by category with product cards
  - 🖼️ Product images and detailed information
  - ❤️ Wishlist functionality
  - 🛒 Shopping cart with quantity management
- **Dashboard Features**:
  - 🎉 Daily deals and discounts banner
  - 📱 Responsive product grid
  - 💳 Integrated payment methods
  - 📍 Delivery address management

### 💳 Payment Integration
- **Multiple Payment Options**:
  - UPI (Indian Payment System)
  - Google Pay
  - PhonePe
  - Paytm
  - Cash on Delivery (COD)
  - **Razorpay** (Complete integration with verification)

### 📦 Order Management
- Order creation and tracking
- Payment verification
- Order status updates
- Order history

### ❤️ Wishlist & Cart
- Add/remove items from wishlist
- Cart management with quantity control
- Persistent storage (localStorage)
- Quick checkout

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** (Local & Atlas support)
- **Mongoose** for ORM
- **JWT** for authentication
- **Cors** for cross-origin requests
- **Helmet** for security

### Frontend
- **HTML5** with semantic markup
- **CSS3** with flexbox and grid
- **Vanilla JavaScript** (no frameworks)
- **Responsive Design** (Mobile & Desktop)
- **Razorpay Checkout API**

## 📁 Project Structure

```
F2M/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Products.js
│   │   ├── Cart.js
│   │   ├── Wishlist.js
│   │   └── Order.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productsController.js
│   │   ├── cartController.js
│   │   ├── wishlistController.js
│   │   └── orderController.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── cart.js
│   │   ├── wishlist.js
│   │   └── orders.js
│   ├── middleware/
│   │   └── auth.js
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── pages/
│   │   ├── index.html (Landing Page)
│   │   ├── farmer-portal.html
│   │   ├── supermarket-portal.html
│   │   ├── farmer-dashboard-v2.html (NEW)
│   │   └── supermarket-dashboard-v2.html (NEW)
│   └── public/
│       └── js/
│           ├── api-client.js
│           ├── farmer-dashboard.js (NEW)
│           └── supermarket-dashboard.js (NEW)
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14+)
- MongoDB (Local or Atlas)
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/farm2market
JWT_SECRET=your_jwt_secret_key
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
PORT=5000
NODE_ENV=development
```

Start backend:
```bash
npm start
```

### Frontend Setup

Simply open `index.html` inn a browser or:
```bash
npm install -g http-server
http-server frontend/pages -p 8000
```

## 📝 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### Products (Farmer)
- `POST /api/products/add` - Add product
- `GET /api/products/my-products` - Get farmer's products
- `GET /api/products/category/:category` - Get by category
- `PUT /api/products/:productId` - Update product
- `DELETE /api/products/:productId` - Delete product

### Products (Supermarket)
- `GET /api/products/all` - Get all products
- `GET /api/products/search?query=...&category=...` - Search products

### Cart
- `POST /api/cart/add` - Add to cart
- `GET /api/cart` - Get cart
- `POST /api/cart/update` - Update quantity
- `POST /api/cart/remove` - Remove item
- `POST /api/cart/clear` - Clear cart

### Wishlist
- `POST /api/wishlist/add` - Add to wishlist
- `GET /api/wishlist` - Get wishlist
- `POST /api/wishlist/remove` - Remove from wishlist

### Orders
- `POST /api/orders/create` - Create order
- `GET /api/orders` - Get user orders
- `POST /api/orders/verify-payment` - Verify Razorpay payment
- `POST /api/orders/update-status` - Update order status

## 🎯 User Flow

### Farmer's Journey
1. Land on homepage → Click "Farmer"
2. Login/Signup with credentials
3. Dashboard with categories
4. Add products with validation
5. View/manage products by category
6. Track sold items

### Supermarket's Journey
1. Land on homepage → Click "Supermarket"
2. Login/Signup with credentials
3. Browse products by category or search
4. Add products to cart with quantity adjustment
5. Add to wishlist
6. Proceed to checkout
7. Select payment method
8. Track order

## 🔒 Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT token authentication
- ✅ CORS protection
- ✅ Helmet security headers
- ✅ MongoDB injection prevention
- ✅ Input validation on both frontend & backend
- ✅ Payment signature verification

## 📱 Responsive Design

- ✅ Mobile-first approach
- ✅ Flexbox & CSS Grid layouts
- ✅ Touch-friendly buttons and inputs
- ✅ Optimized images
- ✅ Fast loading times

## 🎨 UI/UX Features

- Professional gradient backgrounds
- Smooth transitions and animations
- Card-based layouts
- Clear typography hierarchy
- Intuitive navigation
- Success/error message alerts
- Loading states
- Empty states

## 📊 Database Schema

### User
```javascript
{
  name: String,
  contact: String (unique),
  password: String (hashed),
  role: 'farmer' | 'supermarket',
  categories: [String],
  address: String,
  pincode: String,
  landmark: String,
  createdAt: Date
}
```

### Product
```javascript
{
  farmerId: ObjectId,
  category: String,
  name: String,
  quantity: Number,
  pricePerKg: Number,
  image: String,
  createdAt: Date
}
```

### Order
```javascript
{
  orderId: String (unique),
  supermarketId: ObjectId,
  items: Array,
  totalAmount: Number,
  paymentMethod: String,
  paymentStatus: 'PENDING' | 'SUCCESS' | 'FAILED',
  razorpayOrderId: String,
  status: 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED',
  deliveryAddress: { pincode, landmark },
  createdAt: Date
}
```

## ⚠️ Error Handling

- Comprehensive error messages
- Validation on all inputs
- Graceful fallback for network errors
- User-friendly alerts

## 🚀 Performance Optimizations

- Lazy loading images
- Local storage caching
- Minimal dependencies
- Optimized database queries
- CDN for external resources

## 📚 Future Enhancements

- Real-time notifications
- Rating and reviews
- Farmer analytics dashboard
- Bulk order management
- Seasonal products
- Multiple language support
- Advanced filters
- Order tracking with GPS
- Referral system

## 🤝 Contributing

Pull requests welcome! Please ensure:
- Code follows current style
- All tests pass
- Documentation is updated

## 📄 License

MIT License - Feel free to use this project

## 📧 Contact & Support

For issues and questions:
- Create an issue on GitHub
- Email: support@farm2market.com

---

**Built with ❤️ for farmers and supermarkets to connect directly** 🌾🛒
