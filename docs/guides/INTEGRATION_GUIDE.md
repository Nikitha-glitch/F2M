# Farm2Market - Complete Integration & Testing Guide

## 🚀 Quick Start

### 1. Install Dependencies

```bash
# Backend
cd backend
npm install nodemailer

# Frontend (no new dependencies needed - using Chart.js CDN)
```

### 2. Environment Configuration

Add to `.env` file:
```
# EMAIL CONFIGURATION
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASSWORD=your-app-specific-password

# Or for any email provider, update emailService.js with correct SMTP settings
```

**Gmail Setup:**
1. Enable 2-factor authentication on Gmail
2. Create App Password: https://myaccount.google.com/apppasswords
3. Use the generated 16-character password as EMAIL_PASSWORD

### 3. Start the Server

```bash
cd backend
npm start

# Server runs on http://localhost:5000
```

---

## 🧪 Testing Endpoints

### Admin Dashboard Endpoints

**Get Admin Dashboard Data**
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:5000/api/admin/dashboard
```

**Get Platform Statistics**
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:5000/api/admin/stats
```

**Get All Users**
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:5000/api/admin/users
```

**Get All Orders**
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:5000/api/admin/orders
```

**Update Order Status**
```bash
curl -X PUT \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": "ORDER_ID_HERE",
    "status": "DELIVERED"
  }' \
  http://localhost:5000/api/admin/orders/ORDER_ID
```

**Suspend User**
```bash
curl -X POST \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"userId": "USER_ID_HERE"}' \
  http://localhost:5000/api/admin/users/suspend
```

### Farmer Analytics Endpoints

**Get Farmer Analytics**
```bash
curl -H "Authorization: Bearer FARMER_TOKEN" \
  http://localhost:5000/api/analytics/farmer
```

Response includes:
- Total products, quantity, revenue, orders
- Average rating and review count
- Orders by status
- Top 5 products
- Monthly sales trends
- Customer reviews

**Example Response:**
```json
{
  "analytics": {
    "totalProducts": 15,
    "totalQuantity": 1200,
    "totalOrders": 45,
    "totalRevenue": 125000,
    "avgRating": 4.5,
    "reviewCount": 12,
    "ordersByStatus": [
      { "_id": "DELIVERED", "count": 40 },
      { "_id": "PENDING", "count": 5 }
    ],
    "topProducts": [
      {
        "_id": { "productName": "Tomato", "category": "Vegetables" },
        "orderCount": 25,
        "totalRevenue": 25000
      }
    ],
    "monthlySales": [
      { "_id": "2024-01", "totalRevenue": 15000 },
      { "_id": "2024-02", "totalRevenue": 18000 }
    ],
    "reviews": [
      {
        "rating": 4.5,
        "productQuality": 4,
        "delivery": 5,
        "communication": 4.5,
        "comment": "Great products!",
        "supermarketId": { "name": "Supermarket Name" }
      }
    ]
  }
}
```

### Review Endpoints

**Add Review (Supermarket only)**
```bash
curl -X POST \
  -H "Authorization: Bearer SUPERMARKET_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "farmerId": "FARMER_ID",
    "orderId": "ORDER_ID",
    "rating": 4.5,
    "productQuality": 4,
    "delivery": 5,
    "communication": 4.5,
    "comment": "Great products and fast delivery!"
  }' \
  http://localhost:5000/api/reviews/add
```

**Get Farmer Reviews**
```bash
curl http://localhost:5000/api/reviews/farmer/FARMER_ID
```

**Get All Reviews**
```bash
curl http://localhost:5000/api/reviews/all
```

---

## 📊 Accessing Dashboards

### Admin Dashboard
**URL:** `http://localhost:5000/frontend/pages/admin-dashboard.html`

**Features:**
- KPI cards with real-time statistics
- Order status distribution chart
- Revenue trend visualization
- Recent orders table
- User management interface
- Order status update modal
- User suspension functionality

### Farmer Analytics Dashboard
**URL:** `http://localhost:5000/frontend/pages/farmer-analytics.html`

**Features:**
- Performance metrics (products, revenue, orders)
- Average rating display
- Monthly revenue trend chart
- Order status breakdown
- Top products ranking
- Customer reviews section with ratings
- Rating breakdown visualization

---

## ✅ Complete Feature Checklist

### ✅ Admin Functionality
- [x] View all farmers and supermarkets
- [x] View all orders on platform
- [x] Update order status (PENDING → CONFIRMED → SHIPPED → DELIVERED)
- [x] Suspend user accounts
- [x] View platform statistics
- [x] See top-performing farmers
- [x] View recent transactions

### ✅ Farmer Analytics
- [x] Track total products sold
- [x] Monitor revenue trends
- [x] View order status breakdown
- [x] Identify top-performing products
- [x] See customer ratings
- [x] Read customer reviews
- [x] Analyze customer satisfaction by category

### ✅ Email Notifications
- [x] Order confirmation email (to supermarket)
- [x] Payment notification email (to farmers)
- [x] Delivery notification email capability
- [x] Welcome email on registration
- [x] Password reset email

### ✅ Review System
- [x] Supermarkets can rate farmers
- [x] Multi-dimensional ratings (quality, delivery, communication)
- [x] Comments on reviews
- [x] Review aggregation for farmer profiles

### ✅ Order Management
- [x] Email on order creation
- [x] Email on payment confirmation
- [x] Farmer notifications for their orders
- [x] Order status tracking
- [x] Admin order management

---

## 🔍 Testing Scenarios

### Scenario 1: Complete Order Flow with Email
1. Supermarket adds products to cart
2. Supermarket creates order
   - ✅ Email sent to supermarket
3. Payment via Razorpay
4. Payment verification
   - ✅ Email sent to supermarket (confirmation)
   - ✅ Email sent to each farmer (payment notification)

### Scenario 2: Admin Monitoring
1. Admin logs in
2. Visits admin-dashboard.html
3. Views platform statistics
4. Clicks "Update" on an order
5. Changes status to "SHIPPED"
   - ✅ Order status updated in database
   - ✅ Change visible on dashboard

### Scenario 3: Farmer Analytics
1. Farmer logs in
2. Visits farmer-analytics.html
3. Views personal metrics
4. Clicks "Top Products" tab
5. Reviews customer feedback
   - ✅ Analytics loaded correctly
   - ✅ Charts rendered
   - ✅ Reviews displayed

### Scenario 4: Review Submission
1. Order marked as DELIVERED
2. Supermarket submits review (via API or frontend form)
   - Fields: rating, productQuality, delivery, communication, comment
3. Review appears in farmer's dashboard
4. Rating updated in farmer's average

---

## 🐛 Troubleshooting

### Email Not Sending
**Issue:** Emails not received after order creation

**Solutions:**
1. Check `.env` has EMAIL_USER and EMAIL_PASSWORD
2. Verify Gmail app password (not regular password)
3. Check email service settings in `/backend/services/emailService.js`
4. Look for errors in server console: `[Email Service Error]`
5. Verify recipient email addresses in order/user documents

### Admin Dashboard Empty
**Issue:** Dashboard loads but shows 0 statistics

**Solutions:**
1. Verify token is valid: Check localStorage in browser
2. Create test data: Add products, orders via API
3. Check server logs for error messages
4. Verify MongoDB connection: `mongoose.connection.readyState === 1`
5. Make GET request to `/api/admin/stats` to test API

### Analytics Not Loading
**Issue:** Farmer analytics page shows spinners

**Solutions:**
1. Ensure farmer role is set correctly in JWT token
2. Verify farmer has at least one order
3. Check `/api/analytics/farmer` endpoint directly
4. Look for 401/403 authentication errors
5. Verify MongoDB has Order documents with farmerId

### Charts Not Rendering
**Issue:** Chart.js charts appear blank

**Solutions:**
1. Check browser console for Chart.js errors
2. Verify data has values (not empty arrays)
3. Ensure Canvas elements not hidden
4. Clear browser cache and reload
5. Check Chart.js library loaded: `window.Chart` should exist

---

## 📁 File Structure Reference

```
backend/
├── controllers/
│   ├── adminController.js ............ NEW
│   ├── analyticsController.js ........ ENHANCED
│   ├── orderController.js ............ MODIFIED
│   └── [other controllers]
├── routes/
│   ├── admin.js ...................... NEW
│   ├── analytics.js .................. NEW
│   ├── reviews.js .................... NEW
│   └── [other routes]
├── services/
│   └── emailService.js .............. EXISTING
├── models/
│   ├── Review.js ..................... EXISTING
│   └── [other models]
└── index.js .......................... MODIFIED

frontend/pages/
├── admin-dashboard.html ............. NEW
├── farmer-analytics.html ............ NEW
└── [other pages]
```

---

## 🔐 Security Notes

**Protected Endpoints:**
- All `/api/admin/*` - Requires admin/auth token
- All `/api/analytics/*` - Requires auth token
- POST `/api/reviews/add` - Requires supermarket auth

**Open Endpoints:**
- GET `/api/reviews/farmer/:id` - Public (no auth required)
- GET `/api/reviews/all` - Public access

**Authentication:**
- JWT token from login required in `Authorization: Bearer TOKEN` header
- Token decoded and user role/ID extracted
- Farmer endpoints filtered by farmerId
- Admin endpoints accessible to authenticated users

---

## 📈 Performance Considerations

**Data Aggregation (Farmer Analytics):**
- Queries all orders containing farmer's products
- Calculates revenue per order
- Aggregates monthly sales
- Recommend indexing on MongoDB:
  ```javascript
  db.orders.createIndex({ "items.farmerId": 1 })
  db.reviews.createIndex({ "farmerId": 1 })
  ```

**For Large Datasets:**
- Consider pagination for orders list
- Add date range filters to analytics
- Cache analytics results for 5-10 minutes
- Implement query timeouts

---

## 🎓 Next Learning Steps

1. **Real-time Notifications:**
   - Integrate Socket.io
   - Broadcast order updates
   - Push notifications to farmers

2. **Advanced Analytics:**
   - Implement date-range filters
   - Add customer segmentation
   - Predictive analytics with ML

3. **Payment Analytics:**
   - Track payment success rates
   - Analyze payment method preferences
   - Fraud detection

4. **Export Reports:**
   - PDF generation with PDFKit
   - CSV export of analytics
   - Email scheduled reports

---

## 🎉 Success Checklist

After implementation, verify:

- [ ] Backend server starts without errors
- [ ] Admin can access admin-dashboard.html
- [ ] Farmer can access farmer-analytics.html
- [ ] Charts render with sample data
- [ ] Emails configured and sending test emails work
- [ ] Order flow ends with email notifications
- [ ] Reviews can be added and viewed
- [ ] Admin can update order statuses
- [ ] All endpoints respond correctly
- [ ] MongoDB queries complete within 2 seconds

---

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review ENTERPRISE_FEATURES.md for feature details
3. Check server console logs for error messages
4. Test endpoints directly with curl/Postman
5. Verify MongoDB connection and data integrity

Good luck with your Farm2Market platform! 🎉
