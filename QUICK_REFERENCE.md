# 📋 QUICK REFERENCE GUIDE

## Project Overview
**Farm2Market** - A full-stack platform connecting farmers directly to supermarkets/retailers

**Status**: 50% Complete | **Phase**: 2 of 8 | **Architecture**: Service-Oriented

---

## 🗂️ Directory Map

```
F2M/
├── backend/           → Node.js/Express Server
├── frontend/          → React Frontend (Vite)
├── docs/              → Documentation
├── serve.js           → Development server launcher
└── package.json       → Root dependencies
```

---

## 🔧 Backend Entry Points

| Endpoint | File | Type |
|----------|------|------|
| **Auth** | `backend/routes/auth.js` | Register, Login |
| **Products** | `backend/routes/products.js` | CRUD operations |
| **Cart** | `backend/routes/cart.js` | Shopping cart |
| **Orders** | `backend/routes/orders.js` | Order management |
| **Reviews** | `backend/routes/reviews.js` | Reviews & ratings |
| **Wishlist** | `backend/routes/wishlist.js` | Saved items |
| **Admin** | `backend/routes/admin.js` | Admin operations |
| **Analytics** | `backend/routes/analytics.js` | Reports & metrics |

---

## 👥 User Roles

| Role | Access | Key Features |
|------|--------|--------------|
| **Farmer** | Upload products, view sales, track orders | Product management, Analytics |
| **Supermarket** | Browse products, place orders, manage orders | Shopping, Cart, Orders, Reviews |
| **Admin** | System-wide management | Users, Analytics, Platform stats |

---

## 📊 API Response Format

### Success Response
```json
{
  "message": "Operation successful",
  "data": { /* response data */ }
}
```

### Error Response
```json
{
  "message": "Error description",
  "statusCode": 400
}
```

---

## 🗄️ Database Models

| Model | Purpose | Collections |
|-------|---------|-------------|
| **User** | Farmer/Supermarket profiles | users |
| **Products** | Farm produce inventory | products |
| **Cart** | Shopping carts | carts |
| **Order** | Orders & payments | orders |
| **Review** | Product reviews/ratings | reviews |
| **Wishlist** | Saved items | wishlists |

---

## 🔐 Authentication

**Method**: JWT (JSON Web Tokens)  
**Expiry**: 7 days (configurable)  
**Secret**: Set in `.env` as `JWT_SECRET`

### Protected Routes
All routes require valid JWT token in:
```
Authorization: Bearer <token>
```

---

## 💳 Payment Integration

**Provider**: Razorpay  
**Methods**: UPI, Card, Net Banking, Wallet  
**Setup**: Add credentials to `.env`

```env
RAZORPAY_KEY_ID=your-key-id
RAZORPAY_KEY_SECRET=your-key-secret
```

---

## ⚙️ Environment Setup

```env
# Database
MONGODB_URI=mongodb+srv://...

# JWT
JWT_SECRET=your-secret
JWT_EXPIRY=7d

# Payment
RAZORPAY_KEY_ID=...
RAZORPAY_KEY_SECRET=...

# Email (for notifications)
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=app-password

# Server
PORT=5000
NODE_ENV=development
```

---

## 🚀 Quick Start

```bash
# Clone & Install
git clone <repo>
npm install

# Setup .env
cp .env.example .env
# Edit .env with your credentials

# Start Backend
cd backend
npm install
npm start

# Start Frontend (new terminal)
cd frontend
npm install
npm run dev

# App is now running
# Frontend: http://localhost:5173
# Backend:  http://localhost:5000
```

---

## 📚 Documentation Structure

| Folder | Contents |
|--------|----------|
| `docs/analysis/` | Code analysis, reports, findings |
| `docs/implementation/` | Completed features, progress |
| `docs/guides/` | Setup, testing, integration guides |

---

## 🎯 Frontend Pages

| Page | Location | Purpose |
|------|----------|---------|
| Landing | `frontend/pages/index.html` | Main entry point |
| Farmer Dashboard | `frontend/pages/farmer-dashboard.html` | Farmer main interface |
| Farmer Login | `frontend/pages/farmer-login.html` | Farmer auth |
| Supermarket Dashboard | `frontend/pages/supermarket-dashboard.html` | Supermarket main |
| Supermarket Login | `frontend/pages/supermarket-login.html` | Supermarket auth |
| Admin Dashboard | `frontend/pages/admin-dashboard.html` | Admin panel |
| Analytics | `frontend/pages/farmer-analytics.html` | Farmer analytics |
| Auth Portal | `frontend/pages/auth-portal.html` | Generic auth |

---

## 🛠️ Key Technologies

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Razorpay** - Payments

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **Vanilla JS** - Current (migration planned)

---

## 📞 API Endpoints Summary

### Auth
```
POST   /api/auth/signup              Register new user
POST   /api/auth/login               Login user
GET    /api/categories               Get product categories
```

### Products
```
POST   /api/products                 Create product (Farmer)
GET    /api/products                 List all products
GET    /api/products/farmer          Get farmer's products
PUT    /api/products/:id             Update product
DELETE /api/products/:id             Delete product
```

### Cart
```
POST   /api/cart                     Add to cart
GET    /api/cart                     Get cart items
POST   /api/cart/update              Update quantity
POST   /api/cart/remove              Remove item
POST   /api/cart/clear               Clear cart
```

### Orders
```
POST   /api/orders                   Create order
GET    /api/orders                   Get user orders
GET    /api/orders/:id               Get order details
PUT    /api/orders/:id/status        Update order status
POST   /api/orders/verify-payment    Verify payment
POST   /api/orders/:id/cancel        Cancel order
```

### Reviews
```
POST   /api/reviews                  Add review
GET    /api/reviews/farmer/:id       Get farmer reviews
GET    /api/reviews                  Get all reviews (Admin)
DELETE /api/reviews/:id              Delete review
```

### Wishlist
```
POST   /api/wishlist                 Add to wishlist
GET    /api/wishlist                 Get wishlist
POST   /api/wishlist/remove          Remove from wishlist
POST   /api/wishlist/clear           Clear wishlist
GET    /api/wishlist/check/:id       Check if in wishlist
```

### Admin
```
GET    /api/admin/users              All users
GET    /api/admin/orders             All orders
PUT    /api/admin/orders/:id/status  Update order status
POST   /api/admin/users/:id/suspend  Suspend user
POST   /api/admin/users/:id/resume   Resume user
GET    /api/admin/stats              Platform statistics
GET    /api/admin/dashboard          Dashboard data
```

### Analytics
```
GET    /api/analytics/farmer         Farmer analytics
GET    /api/analytics/admin          Admin analytics
GET    /api/analytics/transactions   Recent transactions
GET    /api/analytics/trend          Sales trend
```

---

## 🔍 File Organization

### Backend Controllers (Refactored)
- All 8 controllers follow same pattern
- JSDoc on every export
- Service delegation only
- Consistent error handling
- ~45-140 lines each

### Backend Services (Complete)
- 8 services with all business logic
- Full CRUD operations
- Database aggregations
- Validation & error handling
- ~100-230 lines each

### Backend Routes
- Clean, organized routes
- Proper middleware application
- Standard REST conventions
- Error handling

---

## ✅ Completion Checklist

**Phase 1: Cleanup** ✅ COMPLETE
- [x] Deleted duplicate files (7)
- [x] Organized documentation (14 files)
- [x] Fixed frontend structure
- [x] Cleaned root directory

**Phase 2: Controllers** ✅ COMPLETE
- [x] Refactored all controllers (8)
- [x] Created service layer (8 services)
- [x] Added JSDoc comments
- [x] Standardized error handling

**Phases 3-8: PENDING**
- [ ] Phase 3: Route optimization
- [ ] Phase 4: Middleware enhancement
- [ ] Phase 5: Testing infrastructure
- [ ] Phase 6: Frontend React migration
- [ ] Phase 7: Security hardening
- [ ] Phase 8: Performance & deployment

---

## 📞 Support & Resources

| Resource | Location |
|----------|----------|
| Getting Started | `docs/guides/QUICKSTART.md` |
| Development | `docs/guides/DEVELOPMENT_GUIDE.md` |
| API Docs | `docs/guides/API_REFERENCE.md` |
| Testing | `docs/guides/TESTING_GUIDE.md` |
| Architecture | `docs/analysis/SENIOR_DEVELOPER_ANALYSIS.md` |
| Full Structure | `PROJECT_STRUCTURE.md` |

---

## 🎓 Best Practices Followed

✅ **Code Organization**
- Service layer for business logic
- Controllers for HTTP handling
- Models for data schemas

✅ **Error Handling**
- Try-catch wrapping
- Standardized error responses
- Proper HTTP status codes

✅ **Documentation**
- JSDoc comments on functions
- README files in each directory
- Inline code comments where needed

✅ **Security**
- JWT authentication
- Password hashing (bcryptjs)
- Input validation
- XSS prevention

✅ **Performance**
- Database indexes on key fields
- Pagination support
- Efficient queries

---

**Version**: 2.0 (Phase 2 Complete)  
**Last Updated**: Current Session  
**Next Review**: After Phase 3  
**Project Status**: 50% Complete ✅
