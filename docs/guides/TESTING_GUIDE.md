# Testing Guide - Category System

Complete guide to test the new category-based farmer system.

## Setup

1. Start the server:
```bash
npm run dev
```

2. Open browser: `http://localhost:5000`

---

## Test 1: Farmer Registration - Without Categories (Should Fail)

**Steps:**
1. Click "🚜 Farmer Portal"
2. Click "Sign Up" tab
3. Fill in:
   - Name: Test Farmer 1
   - Contact: 9111111111
   - Password: test@123
   - Confirm: test@123
   - Address: Test Farm
   - Pincode: 100000
4. **DO NOT select any categories**
5. Click "Create Account"

**Expected Result:**
```
❌ Error Message: "⚠️ Please select at least one category!"
```

---

## Test 2: Farmer Registration - With Single Category (Should Pass)

**Steps:**
1. Click "Sign Up" tab (or refresh if still on form)
2. Fill in all fields:
   - Name: Vegetable Farmer
   - Contact: 9222222222
   - Password: secure@123
   - Confirm: secure@123
3. **Select: Vegetables**
4. Leave Address/Pincode/UPI empty (optional)
5. Click "Create Account"

**Expected Result:**
```
✓ Message: "✓ Account created successfully!"
✓ Redirects to Farmer Dashboard
✓ Shows: "📍 Your Registered Categories: [Vegetables]"
```

---

## Test 3: Farmer Registration - With Multiple Categories (Should Pass)

**Steps:**
1. Go back to home, click Farmer Portal again
2. Sign Up with:
   - Name: Fruit & Vegetable Farmer
   - Contact: 9333333333
   - Password: secure@123
   - Confirm: secure@123
3. **Select: Vegetables AND Fruits**
4. Click "Create Account"

**Expected Result:**
```
✓ Account created
✓ Dashboard shows: "[Vegetables] [Fruits]"
✓ Category dropdown has both options
```

---

## Test 4: Add Product - Valid Category (Should Pass)

**Steps:**
1. Login as "Vegetable Farmer" (9222222222 / secure@123)
2. Dashboard shows:
   ```
   📍 Your Registered Categories: [Vegetables]
   ```
3. Fill product form:
   - Product Name: Fresh Tomatoes
   - Category: **Vegetables** ✓
   - Quantity: 100
   - Price: 40
   - Description: Farm fresh red tomatoes
4. Click "➕ Add Product"

**Expected Result:**
```
✓ Message: "✓ Product added successfully!"
✓ Product appears in "Your Products" section
✓ Shows: "📦 Category: Vegetables"
```

---

## Test 5: Add Product - Invalid Category (Should Fail)

**Steps:**
1. Still logged in as "Vegetable Farmer"
2. Fill product form:
   - Product Name: Fresh Milk
   - Category: **Cannot select** (dropdown only shows Vegetables)
   - Quantity: 100
   - Price: 500
3. Try to submit
4. (If you manually edit API, it will fail at backend)

**Expected Result:**
```
❌ Category "Dairy Products" dropdown option is DISABLED
❌ If backend is called directly:
   Error: "Category 'Dairy Products' not in your registered categories"
```

---

## Test 6: Multi-Category Farmer - Add Different Products

**Steps:**
1. Login as "Fruit & Vegetable Farmer" (9333333333 / secure@123)
2. Dashboard shows:
   ```
   📍 Your Registered Categories: [Vegetables] [Fruits]
   ```
3. Add Product 1:
   - Name: Carrots
   - Category: **Vegetables** ✓
   - Quantity: 200
   - Price: 30
   - Submit

**Expected Result:** ✓ Product 1 added

4. Add Product 2:
   - Name: Fresh Mangoes
   - Category: **Fruits** ✓
   - Quantity: 150
   - Price: 80
   - Submit

**Expected Result:** ✓ Product 2 added

5. Check "Your Products" section:
   ```
   ✓ Shows 2 products
   ✓ Carrots: 📦 Category: Vegetables
   ✓ Mangoes: 📦 Category: Fruits
   ```

---

## Test 7: Login & Verify Categories Persist

**Steps:**
1. Logout (click Logout button)
2. Login as "Vegetable Farmer" (9222222222 / secure@123)
3. Dashboard displays:
   ```
   ✓ Categories still show: [Vegetables]
   ✓ Product form dropdown only has: Vegetables
   ✓ Your Products list shows previous products
   ```

**Expected Result:**
```
✓ All data persisted in database
✓ Category restrictions still enforced
```

---

## Test 8: Supermarket Portal (Unchanged)

**Steps:**
1. Go to Home
2. Click "🏪 Supermarket Portal"
3. Sign Up:
   - Name: Big Mart Supermarket
   - Contact: 7777777777
   - Password: secure@123
   - Confirm: secure@123
4. **No categories appear** (only for farmers)
5. Click "Create Account"

**Expected Result:**
```
✓ Supermarket account created
✓ Redirects to Supermarket Dashboard
✓ Shows all products from all farmers
✓ Can view farmers' categories but cannot filter
```

---

## Test 9: Browse Products as Supermarket

**Steps:**
1. Login as Supermarket (7777777777 / secure@123)
2. Should see products from all farmers:
   - Fresh Tomatoes (Category: Vegetables)
   - Carrots (Category: Vegetables)
   - Fresh Mangoes (Category: Fruits)

**Expected Result:**
```
✓ All products visible
✓ Each shows farmer info and category
✓ Can click "Contact Farmer" 
✓ Filter/Search functionality works
```

---

## Test 10: API Testing (Advanced)

### Test 10A: Invalid Category via API
```bash
# 1. Get valid token from login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"contact": "9222222222", "password": "secure@123"}'

# Response: { "token": "..." }

# 2. Try to add invalid category
curl -X POST http://localhost:5000/api/products \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Milk",
    "category": "Dairy Products",
    "qty": 100,
    "price": 50,
    "description": "Fresh milk"
  }'

# Expected Error Response:
# {
#   "message": "Category 'Dairy Products' is not in your registered categories",
#   "yourCategories": ["Vegetables"],
#   "message2": "You can only add products from categories you registered during signup"
# }
```

### Test 10B: Get Valid Categories
```bash
curl http://localhost:5000/api/auth/categories

# Expected Response:
# {
#   "categories": [
#     "Vegetables",
#     "Fruits",
#     "Leafy Vegetables",
#     "Grains & Pulses",
#     "Dairy Products",
#     "Herbs & Spices"
#   ]
# }
```

---

## Common Issues & Fixes

### Issue 1: "Cannot read property 'categories' of undefined"
**Fix:** Make sure user data is properly loaded from localStorage. Check browser DevTools → Application → LocalStorage

### Issue 2: Category dropdown is empty
**Fix:** Farmer might not have categories. Check:
1. Signup form required categories
2. Categories were sent to backend
3. User data in localStorage includes categories

### Issue 3: "Categories endpoint returns 500 error"
**Fix:** Backend startup issue. 
```bash
# Restart backend
npm run dev
```

### Issue 4: Products not showing in dashboard
**Fix:** Using wrong endpoint. Dashboard uses `GET /api/products/my-products` (requires auth). Verify:
1. Token is valid in localStorage
2. Farmer _id matches product creator

---

## Test Data Created

After completing all tests, your database should have:

**Users:**
1. Vegetable Farmer (9222222222) - Categories: [Vegetables]
2. Fruit & Vegetable Farmer (9333333333) - Categories: [Vegetables, Fruits]
3. Supermarket (7777777777) - Categories: []

**Products:**
1. Fresh Tomatoes - Farmer: Vegetable Farmer
2. Carrots - Farmer: Fruit & Vegetable Farmer
3. Fresh Mangoes - Farmer: Fruit & Vegetable Farmer

---

## Validation Checklist

- [ ] Farmer cannot signup without categories
- [ ] Farmer can signup with one category
- [ ] Farmer can signup with multiple categories
- [ ] Category dropdown shows only farmer's categories
- [ ] Cannot add product from unregistered category
- [ ] Products show category information
- [ ] Supermarket doesn't see category selection
- [ ] Supermarket can see all products
- [ ] Categories persist after logout/login
- [ ] API validates categories server-side

---

## Notes

✅ All validations are **dual-layered**:
- **Frontend:** Prevents invalid selections in UI
- **Backend:** Prevents direct API bypass attempts

✅ Categories are **immutable** after signup (design choice)
- Future: Add category management in settings

✅ Database **enforces** valid categories via enum

---

**Testing Complete! ✓**
