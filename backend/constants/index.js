/**
 * Application Constants
 * Centralized place for all magic strings and hardcoded values
 * This eliminates duplication and makes changes easier
 */

// User Roles
const USER_ROLES = {
  FARMER: 'farmer',
  SUPERMARKET: 'supermarket'
};

// Product Categories (must match User schema)
const PRODUCT_CATEGORIES = [
  'Vegetables',
  'Fruits',
  'Leafy Vegetables',
  'Grains & Pulses',
  'Dairy Products',
  'Herbs & Spices'
];

// Allowed product items by category
const ALLOWED_ITEMS_BY_CATEGORY = {
  'Vegetables': [
    'potato', 'tomato', 'onion', 'carrot', 'cabbage', 'cauliflower', 'spinach',
    'brinjal', 'cucumber', 'capsicum', 'beans', 'peas', 'pumpkin', 'radish',
    'beetroot', 'ladies finger', 'bottle gourd', 'bitter gourd', 'ridge gourd',
    'snake gourd', 'drumstick', 'garlic', 'ginger', 'chilli', 'lemon', 'broccoli',
    'mushroom'
  ],
  'Leafy Vegetables': [
    'spinach', 'coriander', 'mint', 'fenugreek', 'curry leaves', 'amaranthus',
    'spring onion', 'lettuce', 'kale', 'methi'
  ],
  'Fruits': [
    'apple', 'banana', 'orange', 'mango', 'grapes', 'papaya', 'watermelon',
    'muskmelon', 'pomegranate', 'guava', 'pineapple', 'sapota', 'sweet lime',
    'strawberry', 'kiwi', 'dragon fruit', 'custard apple', 'jackfruit', 'litchi',
    'coconut', 'fig', 'peach', 'plum', 'avocado'
  ],
  'Dairy Products': [
    'milk', 'curd', 'paneer', 'butter', 'ghee', 'cheese', 'buttermilk', 'cream',
    'yogurt', 'lassi', 'khoa', 'condensed milk'
  ],
  'Grains & Pulses': [
    'rice', 'wheat', 'dal', 'chickpea', 'lentil', 'beans', 'pulses', 'millet',
    'corn', 'barley', 'oats'
  ],
  'Herbs & Spices': [
    'turmeric', 'chilli powder', 'cumin', 'coriander powder', 'garam masala',
    'asafoetida', 'fenugreek seeds', 'cloves', 'cinnamon', 'cardamom'
  ]
};

// Payment Methods
const PAYMENT_METHODS = {
  UPI: 'UPI',
  GPAY: 'GPAY',
  PHONEPE: 'PHONEPE',
  PAYTM: 'PAYTM',
  COD: 'COD',
  RAZORPAY: 'RAZORPAY'
};

// Payment Statuses
const PAYMENT_STATUS = {
  PENDING: 'PENDING',
  SUCCESS: 'SUCCESS',
  FAILED: 'FAILED'
};

// Order Statuses
const ORDER_STATUS = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  SHIPPED: 'SHIPPED',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED'
};

// Product Unit
const PRODUCT_UNIT = {
  KG: 'kg',
  UNITS: 'units',
  LITERS: 'liters',
  DOZEN: 'dozen'
};

// JWT Configuration
const JWT_CONFIG = {
  EXPIRY: process.env.JWT_EXPIRY || '7d',
  ALGORITHM: 'HS256'
};

// API Response Codes
const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503
};

// Error Messages
const ERROR_MESSAGES = {
  UNAUTHORIZED: 'Unauthorized access',
  FORBIDDEN: 'Forbidden resource',
  NOT_FOUND: 'Resource not found',
  INVALID_CREDENTIALS: 'Invalid credentials provided',
  USER_EXISTS: 'User already exists',
  PRODUCT_NOT_FOUND: 'Product not found',
  CART_EMPTY: 'Cart is empty',
  INVALID_CATEGORY: 'Invalid category provided',
  INVALID_ROLE: 'Invalid user role',
  SERVER_ERROR: 'Internal server error',
  DATABASE_ERROR: 'Database operation failed',
  VALIDATION_ERROR: 'Validation failed'
};

// Success Messages
const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful',
  SIGNUP_SUCCESS: 'Signup successful',
  PRODUCT_CREATED: 'Product created successfully',
  PRODUCT_UPDATED: 'Product updated successfully',
  PRODUCT_DELETED: 'Product deleted successfully',
  CART_UPDATED: 'Cart updated successfully',
  ORDER_CREATED: 'Order created successfully',
  REVIEW_ADDED: 'Review added successfully',
  SUCCESS: 'Operation successful'
};

// Validation Rules
const VALIDATION_RULES = {
  PASSWORD_MIN_LENGTH: 6,
  PASSWORD_MAX_LENGTH: 128,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 100,
  CONTACT_MIN_LENGTH: 10,
  CONTACT_MAX_LENGTH: 15,
  QUANTITY_MIN: 0.1,
  PRICE_MIN: 0,
  PRICE_MAX: 1000000
};

module.exports = {
  USER_ROLES,
  PRODUCT_CATEGORIES,
  ALLOWED_ITEMS_BY_CATEGORY,
  PAYMENT_METHODS,
  PAYMENT_STATUS,
  ORDER_STATUS,
  PRODUCT_UNIT,
  JWT_CONFIG,
  HTTP_STATUS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  VALIDATION_RULES
};
