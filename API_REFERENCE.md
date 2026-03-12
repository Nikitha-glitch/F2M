# 📊 Complete API Reference & Database Schema

## 🗄️ Database Schema (MongoDB)

### Collection: users
```javascript
{
  _id: ObjectId,
  name: String,
  contact: String, // unique
  password: String, // hashed with bcrypt
  role: "farmer" | "supermarket",
  categories: ["Vegetables", "Fruits", ...], // only for farmers
  address: String,
  pincode: String,
  landmark: String,
  upi: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Collection: products
```javascript
{
  _id: ObjectId,
  farmerId: ObjectId, // ref: users
  category: "Vegetables" | "Fruits" | "Leafy Vegetables" | "Dairy Products",
  name: String,
  quantity: Number, // in kg
  unit: String, // "kg"
  pricePerKg: Number,
  image: String,
  description: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Collection: carts
```javascript
{
  _id: ObjectId,
  supermarketId: ObjectId, // ref: users
  items: [
    {
      product: {
        id: ObjectId,
        name: String,
        price: Number,
        category: String
      },
      farmerId: ObjectId,
      quantity: Number,
      pricePerKg: Number
    }
  ],
  totalPrice: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Collection: wishlists
```javascript
{
  _id: ObjectId,
  supermarketId: ObjectId, // ref: users
  items: [
    {
      product: {
        id: ObjectId,
        name: String,
        price: Number,
        category: String
      },
      farmerId: ObjectId,
      addedAt: Date
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

### Collection: orders
```javascript
{
  _id: ObjectId,
  orderId: String, // unique like "ORD-1709876543210"
  supermarketId: ObjectId, // ref: users
  items: [
    {
      product: {
        name: String,
        category: String,
        price: Number
      },
      farmerId: ObjectId,
      quantity: Number,
      pricePerKg: Number,
      subtotal: Number
    }
  ],
  totalAmount: Number,
  paymentMethod: "UPI" | "GPAY" | "PHONEPE" | "PAYTM" | "COD" | "RAZORPAY",
  paymentStatus: "PENDING" | "SUCCESS" | "FAILED",
  paymentId: String,
  razorpayOrderId: String,
  deliveryAddress: {
    pincode: String,
    landmark: String
  },
  status: "PENDING" | "CONFIRMED" | "SHIPPED" | "DELIVERED" | "CANCELLED",
  createdAt: Date,
  deliveredAt: Date
}
```

---

## 🔌 API Endpoints

### Authentication Routes
**Base URL: `/api/auth`**

#### Signup (New User)
```
POST /signup
Content-Type: application/json

Request Body:
{
  "name": "John Farmer",
  "contact": "9876543210",
  "password": "Test@123",
  "role": "farmer",
  "categories": ["Vegetables", "Fruits"],
  "address": "123 Farm Lane",
  "pincode": "560001",
  "landmark": "Near Market"
}

Response (200):
{
  "message": "Signup successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "60d5ec49f1b2c72d2c8d9e1f",
    "name": "John Farmer",
    "contact": "9876543210",
    "role": "farmer"
  }
}
```

#### Login
```
POST /login
Content-Type: application/json

Request Body:
{
  "contact": "9876543210",
  "password": "Test@123"
}

Response (200):
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "60d5ec49f1b2c72d2c8d9e1f",
    "name": "John Farmer",
    "role": "farmer"
  }
}
```

---

### Product Routes
**Base URL: `/api/products`**
**Required Header: `Authorization: Bearer <token>`**

#### Add Product (Farmer Only)
```
POST /add
Content-Type: application/json

Request Body:
{
  "category": "Vegetables",
  "name": "Tomato",
  "quantity": 100,
  "pricePerKg": 40
}

Response (201):
{
  "message": "Product added successfully",
  "product": {
    "_id": "60d5ec49f1b2c72d2c8d9e1f",
    "farmerId": "60d5ec49f1b2c72d2c8d9e1e",
    "category": "Vegetables",
    "name": "Tomato",
    "quantity": 100,
    "pricePerKg": 40,
    "createdAt": "2024-03-10T10:30:00Z"
  }
}
```

#### Get My Products (Farmer)
```
GET /my-products

Response (200):
{
  "products": [
    {
      "_id": "60d5ec49f1b2c72d2c8d9e1f",
      "category": "Vegetables",
      "name": "Tomato",
      "quantity": 100,
      "pricePerKg": 40
    }
  ]
}
```

#### Get All Products (Supermarket)
```
GET /all

Response (200):
{
  "products": [
    {
      "_id": "60d5ec49f1b2c72d2c8d9e1f",
      "farmerId": "60d5ec49f1b2c72d2c8d9e1e",
      "category": "Vegetables",
      "name": "Tomato",
      "quantity": 100,
      "pricePerKg": 40
    }
  ]
}
```

#### Get Products by Category
```
GET /category/Vegetables

Response (200):
{
  "products": [...]
}
```

#### Search Products
```
GET /search?query=tomato&category=Vegetables

Response (200):
{
  "products": [...]
}
```

#### Update Product
```
PUT /:productId
Content-Type: application/json

Request Body:
{
  "quantity": 150,
  "pricePerKg": 45
}

Response (200):
{
  "message": "Product updated",
  "product": {...}
}
```

#### Delete Product
```
DELETE /:productId

Response (200):
{
  "message": "Product deleted"
}
```

---

### Cart Routes
**Base URL: `/api/cart`**
**Required Authorization: Supermarket User**

#### Add to Cart
```
POST /add
Content-Type: application/json

Request Body:
{
  "productId": "60d5ec49f1b2c72d2c8d9e1f",
  "farmerId": "60d5ec49f1b2c72d2c8d9e1e",
  "quantity": 5,
  "pricePerKg": 40
}

Response (200):
{
  "message": "Item added to cart",
  "cart": {
    "supermarketId": "...",
    "items": [...],
    "totalPrice": 200
  }
}
```

#### Get Cart
```
GET /

Response (200):
{
  "cart": {
    "supermarketId": "60d5ec49f1b2c72d2c8d9e1e",
    "items": [
      {
        "product": {
          "name": "Tomato",
          "price": 40,
          "category": "Vegetables"
        },
        "quantity": 5,
        "pricePerKg": 40
      }
    ],
    "totalPrice": 200
  }
}
```

#### Update Cart Item
```
POST /update
Content-Type: application/json

Request Body:
{
  "productId": "60d5ec49f1b2c72d2c8d9e1f",
  "farmerId": "60d5ec49f1b2c72d2c8d9e1e",
  "quantity": 10
}

Response (200):
{
  "message": "Cart updated",
  "cart": {...}
}
```

#### Remove from Cart
```
POST /remove
Content-Type: application/json

Request Body:
{
  "productId": "60d5ec49f1b2c72d2c8d9e1f",
  "farmerId": "60d5ec49f1b2c72d2c8d9e1e"
}

Response (200):
{
  "message": "Item removed from cart",
  "cart": {...}
}
```

#### Clear Cart
```
POST /clear

Response (200):
{
  "message": "Cart cleared",
  "cart": {"items": [], "totalPrice": 0}
}
```

---

### Wishlist Routes
**Base URL: `/api/wishlist`**
**Required Authorization: Supermarket User**

#### Add to Wishlist
```
POST /add
Content-Type: application/json

Request Body:
{
  "productId": "60d5ec49f1b2c72d2c8d9e1f",
  "farmerId": "60d5ec49f1b2c72d2c8d9e1e"
}

Response (200):
{
  "message": "Added to wishlist",
  "wishlist": {...}
}
```

#### Get Wishlist
```
GET /

Response (200):
{
  "wishlist": {
    "items": [
      {
        "product": {
          "name": "Tomato",
          "price": 40
        },
        "farmerId": "..."
      }
    ]
  }
}
```

#### Remove from Wishlist
```
POST /remove
Content-Type: application/json

Request Body:
{
  "productId": "60d5ec49f1b2c72d2c8d9e1f"
}

Response (200):
{
  "message": "Removed from wishlist",
  "wishlist": {...}
}
```

---

### Order Routes
**Base URL: `/api/orders`**
**Required Authorization: All Users**

#### Create Order (Supermarket)
```
POST /create
Content-Type: application/json

Request Body:
{
  "paymentMethod": "RAZORPAY",
  "deliveryAddress": {
    "pincode": "560001",
    "landmark": "Near Market"
  }
}

Response (201):
{
  "message": "Order created",
  "order": {
    "orderId": "ORD-1709876543210",
    "supermarketId": "...",
    "items": [...],
    "totalAmount": 500,
    "paymentMethod": "RAZORPAY",
    "razorpayOrderId": "order_1234567890"
  },
  "razorpayKey": "rzp_test_..."
}
```

#### Get User Orders
```
GET /

Response (200):
{
  "orders": [
    {
      "orderId": "ORD-1709876543210",
      "totalAmount": 500,
      "status": "CONFIRMED",
      "createdAt": "2024-03-10T10:30:00Z"
    }
  ]
}
```

#### Verify Payment (Razorpay)
```
POST /verify-payment
Content-Type: application/json

Request Body:
{
  "razorpayOrderId": "order_1234567890",
  "razorpayPaymentId": "pay_1234567890",
  "razorpaySignature": "signature_hash"
}

Response (200):
{
  "message": "Payment verified successfully",
  "order": {
    "paymentStatus": "SUCCESS",
    "status": "CONFIRMED"
  }
}
```

#### Update Order Status (Admin/Farmer)
```
POST /update-status
Content-Type: application/json

Request Body:
{
  "orderId": "60d5ec49f1b2c72d2c8d9e1f",
  "status": "SHIPPED"
}

Response (200):
{
  "message": "Order status updated",
  "order": {...}
}
```

---

## 🔐 Authentication Header Example

All protected routes require:
```
GET /api/products/my-products HTTP/1.1
Host: localhost:5000
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2MGQ1ZWM0OWYxYjJjNzJkMmM4ZDllMWUiLCJpYXQiOjE2MjQzOTA2MDAsImV4cCI6MTYyNDQ3NzAwMH0.K5J8kqL9-pP2mQ3rS1tU4vW5xY6zA7bC8dE9fG0hI1
```

---

## 📝 Error Codes & Responses

### Success Codes
- **200 OK** - Request successful
- **201 Created** - Resource created successfully

### Error Codes
- **400 Bad Request** - Invalid input
- **401 Unauthorized** - Missing/invalid token
- **404 Not Found** - Resource not found
- **500 Server Error** - Server error

### Sample Error Response
```javascript
{
  "message": "All fields are required",
  "error": "VALIDATION_ERROR"
}
```

---

## 💳 Payment Methods Supported

1. **UPI** - Unified Payments Interface
2. **GPAY** - Google Pay
3. **PHONEPE** - PhonePe Wallet
4. **PAYTM** - Paytm Wallet
5. **COD** - Cash on Delivery
6. **RAZORPAY** - Credit/Debit Card via Razorpay

---

## Testing with Postman

**Import Collection:**
1. Create new request collection
2. Set Authorization to "Bearer Token"
3. Use endpoints above
4. Test each endpoint

**Test Sequence:**
1. POST /auth/signup → Get token
2. POST /products/add → Add product
3. GET /products/all → Load products
4. POST /cart/add → Add to cart
5. POST /orders/create → Create order
6. POST /orders/verify-payment → Complete payment

---

This comprehensive API guide covers all endpoints and database structures! 🎉
