# Farm2Market - Category System Implementation

## Overview
The website now implements a **strict category-based system** where farmers can only add products from the categories they registered during signup.

## Categories Available

1. **🥬 Vegetables** - Tomatoes, Onions, Carrots, Potatoes, Cabbage, etc.
2. **🍎 Fruits** - Apples, Bananas, Mangoes, Oranges, Grapes, etc.
3. **🌿 Leafy Vegetables** - Spinach, Lettuce, Kale, Methi, Coriander, etc.
4. **🌾 Grains & Pulses** - Rice, Wheat, Lentils, Beans, Dal, etc.
5. **🥛 Dairy Products** - Milk, Ghee, Butter, Paneer, Yogurt, etc.
6. **🌶️ Herbs & Spices** - Turmeric, Pepper, Cumin, Coriander, Ginger, etc.

## How It Works

### 1. **Farmer Signup**
When a farmer registers:
- They **MUST select at least one category**
- They can select multiple categories (e.g., both Vegetables and Fruits)
- These categories are permanently stored in their account
- They cannot change categories later (upgrade in roadmap)

```javascript
// User model stores:
{
  name: "John Farmer",
  contact: "9999999999",
  role: "farmer",
  categories: ["Vegetables", "Fruits"],  // Required for farmers
  // ...other fields
}
```

### 2. **Product Addition**
When a farmer adds a product:
- A **category dropdown** appears with ONLY their registered categories
- They can only select from their pre-registered categories
- **Backend validates** that category matches farmer's registered categories
- If category is invalid, the API returns an error

**Frontend Validation:**
- Dropdown only shows farmer's categories
- Cannot submit form without selecting a category
- Error messages guide the user

**Backend Validation:**
- Server checks if category is in farmer's `categories` array
- Returns error if category mismatch:
  ```
  {
    message: "Category 'Dairy Products' is not in your registered categories",
    yourCategories: ["Vegetables", "Fruits"]
  }
  ```

### 3. **Product Display**
- Farmer sees their registered categories in a highlighted section
- Category tags show exactly what they're allowed to sell
- Product list shows category for each product

## Database Schema Changes

### User Model (`User.js`)
```javascript
{
  name: String,
  contact: String,
  password: String,
  role: String,  // 'farmer' | 'supermarket'
  
  // NEW FIELD:
  categories: {
    type: [String],
    enum: ['Vegetables', 'Fruits', 'Leafy Vegetables', 'Grains & Pulses', 'Dairy Products', 'Herbs & Spices'],
    required: true (for farmers),
    default: []
  },
  
  address: String,
  pincode: String,
  upi: String
}
```

### Product Model (`Product.js`)
```javascript
{
  name: String,
  category: String,  // Must match one of farmer's categories
  qty: Number,
  price: Number,
  description: String,
  farmer: ObjectId,  // Reference to User
  farmerName: String,
  farmerContact: String,
  createdAt: Date,
  updatedAt: Date
}
```

## API Changes

### 1. **Signup Endpoint** (`/api/auth/signup`)

**Request:**
```json
{
  "name": "Rajesh Kumar",
  "contact": "9876543210",
  "password": "secure123",
  "role": "farmer",
  "categories": ["Vegetables", "Fruits"],
  "address": "Farm Area, Pune",
  "pincode": "411001",
  "upi": "rajesh@upi"
}
```

**Response (Success):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Rajesh Kumar",
    "contact": "9876543210",
    "role": "farmer",
    "categories": ["Vegetables", "Fruits"]
  }
}
```

**Response (Error - No Categories):**
```json
{
  "message": "Farmers must select at least one category",
  "validCategories": ["Vegetables", "Fruits", "Leafy Vegetables", "Grains & Pulses", "Dairy Products", "Herbs & Spices"]
}
```

### 2. **Categories Endpoint** (`/api/auth/categories`)

**Request:** `GET /api/auth/categories`

**Response:**
```json
{
  "categories": ["Vegetables", "Fruits", "Leafy Vegetables", "Grains & Pulses", "Dairy Products", "Herbs & Spices"]
}
```

### 3. **Create Product Endpoint** (`/api/products`)

**Request:**
```json
{
  "name": "Fresh Tomatoes",
  "category": "Vegetables",
  "qty": 500,
  "price": 40,
  "description": "Beautiful red tomatoes from our farm"
}
```

**Response (Success):**
```json
{
  "message": "Product created successfully",
  "product": {
    "id": "507f1f77bcf86cd799439012",
    "name": "Fresh Tomatoes",
    "category": "Vegetables",
    "qty": 500,
    "price": 40,
    "description": "Beautiful red tomatoes from our farm",
    "farmer": "507f1f77bcf86cd799439011"
  }
}
```

**Response (Error - Invalid Category):**
```json
{
  "message": "Category 'Dairy Products' is not in your registered categories",
  "yourCategories": ["Vegetables", "Fruits"],
  "message2": "You can only add products from categories you registered during signup"
}
```

### 4. **Get Categories Endpoint** (`/api/auth/categories`)
Returns available categories for signup forms.

### 5. **Get Farmer's Own Products** (`/api/products/my-products`)
New endpoint to fetch only the authenticated farmer's products.

## Frontend Implementation

### 1. **Auth Portal (`auth-portal.html`)**

**Farmer Signup:**
- Shows category grid with multi-select checkboxes
- Displays: Vegetables, Fruits, Leafy Vegetables, Grains & Pulses, Dairy Products, Herbs & Spices
- At least one category is required
- Error message if none selected
- Categories only shown for farmers, not supermarkets

### 2. **Farmer Dashboard (`farmer-dashboard.html`)**

**Categories Display:**
```
📍 Your Registered Categories:
[Vegetables] [Fruits]
You can only add products from these categories
```

**Product Form:**
- Category dropdown (populated with farmer's categories only)
- Cannot select invalid categories
- Error message guides users

**Product List:**
- Shows category for each product
- Prevents editing category to invalid option

### 3. **API Client (`api-client.js`)**

**New Methods:**
- `APIClient.getCategories()` - Fetch all valid categories
- `APIClient.getFarmerProducts()` - Get farmer's own products

## Backend Implementation

### 1. **Updated Controllers**

**authController.js:**
```javascript
// Validates categories during signup
if (role === 'farmer' && (!categories || categories.length === 0)) {
  return error("Farmers must select at least one category");
}

// Validates all categories are valid
const invalidCategories = categories.filter(cat => !VALID_CATEGORIES.includes(cat));
if (invalidCategories.length > 0) {
  return error(`Invalid categories: ${invalidCategories.join(', ')}`);
}
```

**productController.js:**
```javascript
// Validates product category against farmer's categories
if (!farmer.categories.includes(category)) {
  return error(`Category '${category}' not in your registered categories`);
}

// Creates product only if valid
const product = await Product.create({
  name, category, qty, price, description,
  farmer: farmer._id
});
```

### 2. **Updated Routes**

```javascript
// POST /api/products - Create product (auth required)
router.post('/', auth, createProducts);

// GET /api/products/my-products - Get farmer's products (auth required)
router.get('/my-products', auth, getFarmerProducts);

// PUT /api/products/:id - Update product (auth required)
router.put('/:id', auth, updateProduct);

// DELETE /api/products/:id - Delete product (auth required)
router.delete('/:id', auth, deleteProduct);
```

## Validation Flow

### Farmer Signup Validation
```
User Fills Form
        ↓
Frontend: Validate categories selected
        ↓
Send to Backend
        ↓
Backend: Validate categories format
        ↓
Backend: Check all categories in VALID_CATEGORIES list
        ↓
Backend: Create user with categories
        ↓
✓ Account created with category restrictions
```

### Product Creation Validation
```
Farmer Selects Category from Dropdown
        ↓
Frontend: Validate form fields
        ↓
Send POST /api/products
        ↓
Backend: Check authentication
        ↓
Backend: Fetch farmer details
        ↓
Backend: Check category in farmer.categories array
        ↓
Backend: Validate quantity > 0, price >= 0
        ↓
✓ Create product OR
✗ Return error with valid categories
```

## Examples

### Example 1: Vegetable Farmer
```
Name: Rajesh Singh
Registered Categories: [Vegetables, Leafy Vegetables]

Can Add:
✓ Tomatoes (Vegetables)
✓ Onions (Vegetables)
✓ Spinach (Leafy Vegetables)

Cannot Add:
✗ Mangoes (Fruits) - Error!
✗ Milk (Dairy Products) - Error!
✗ Turmeric (Herbs & Spices) - Error!
```

### Example 2: Dairy Farmer
```
Name: Priya Milkfarm
Registered Categories: [Dairy Products]

Can Add:
✓ Fresh Milk
✓ Paneer
✓ Butter

Cannot Add:
✗ Carrots (Vegetables) - Error!
✗ Rice (Grains & Pulses) - Error!
```

## Testing the System

### Test Case 1: Farmer Signup Without Categories
1. Go to Farmer Portal
2. Try to create account without selecting categories
3. ❌ Error: "Please select at least one category!"

### Test Case 2: Farmer Signup With Categories
1. Go to Farmer Portal
2. Select "Vegetables" and "Fruits"
3. Complete signup
4. ✅ Account created with 2 categories

### Test Case 3: Add Product From Valid Category
1. Login as farmer with "Vegetables" category
2. Select category "Vegetables"
3. Add "Tomatoes" product
4. ✅ Product created

### Test Case 4: Add Product From Invalid Category
1. Login as farmer with only "Vegetables" category
2. Try to manually add product with category "Dairy Products"
3. ❌ Error: "Category 'Dairy Products' is not in your registered categories"

## Future Enhancements

1. **Category Management** - Allow farmers to add/remove categories after signup
2. **Multiple Roles** - Farmer can also be supermarket
3. **Seasonal Categories** - Enable/disable categories by season
4. **Category Analytics** - Show most popular categories
5. **Category Recommendations** - AI suggestions for crop rotation

## Security Considerations

✅ **Frontend Validation** - Prevents accidental invalid selections
✅ **Backend Validation** - Prevents malicious API requests
✅ **Database Constraints** - Enum validation on category field
✅ **Authentication** - Only authenticated farmers can create products
✅ **Authorization** - Farmers can only modify their own products

---

**Status:** ✅ Fully Implemented
**Version:** 1.0
**Last Updated:** February 19, 2026
