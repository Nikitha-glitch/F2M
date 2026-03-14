/**
 * Database Seeding Script
 * Populates realistic demo data for Farm2Market platform
 * Run: node backend/scripts/seed.js
 */

const mongoose = require('mongoose');
const bcryptjs = require('bcryptjs');
require('dotenv').config();

// Models
const User = require('../models/User');
const Product = require('../models/Products');
const Cart = require('../models/Cart');
const Order = require('../models/Order');
const Review = require('../models/Review');
const Wishlist = require('../models/Wishlist');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/farm2market';

// Seed Data
const farmers = [
  {
    name: 'Raj Kumar Singh',
    email: 'farmer.raj@example.com',
    phone: '9876543210',
    password: 'SecurePass@123',
    role: 'farmer',
    location: 'Maharashtra',
    farmName: 'Green Valley Farms',
    profileImage: 'https://via.placeholder.com/150?text=Raj+Kumar',
    description: 'Organic farming since 2010',
    yearOfExperience: 13
  },
  {
    name: 'Priya Patel',
    email: 'farmer.priya@example.com',
    phone: '9876543211',
    password: 'SecurePass@123',
    role: 'farmer',
    location: 'Gujarat',
    farmName: 'Sunrise Organic Farm',
    profileImage: 'https://via.placeholder.com/150?text=Priya+Patel',
    description: 'Vegetable specialist',
    yearOfExperience: 8
  },
  {
    name: 'Arjun Verma',
    email: 'farmer.arjun@example.com',
    phone: '9876543212',
    password: 'SecurePass@123',
    role: 'farmer',
    location: 'Punjab',
    farmName: 'Punjab Golden Fields',
    profileImage: 'https://via.placeholder.com/150?text=Arjun+Verma',
    description: 'Wheat and rice cultivation',
    yearOfExperience: 15
  },
  {
    name: 'Isha Sharma',
    email: 'farmer.isha@example.com',
    phone: '9876543213',
    password: 'SecurePass@123',
    role: 'farmer',
    location: 'Himachal Pradesh',
    farmName: 'Hill Valley Produce',
    profileImage: 'https://via.placeholder.com/150?text=Isha+Sharma',
    description: 'Apple and fruit orchard',
    yearOfExperience: 10
  },
  {
    name: 'Vikram Singh',
    email: 'farmer.vikram@example.com',
    phone: '9876543214',
    password: 'SecurePass@123',
    role: 'farmer',
    location: 'Uttar Pradesh',
    farmName: 'Fertile Lands Farm',
    profileImage: 'https://via.placeholder.com/150?text=Vikram+Singh',
    description: 'Mixed crop farmer',
    yearOfExperience: 12
  }
];

const supermarkets = [
  {
    name: 'Fresh Mart Mumbai',
    email: 'supermarket1@example.com',
    phone: '9123456789',
    password: 'SecurePass@123',
    role: 'supermarket',
    location: 'Mumbai, Maharashtra',
    shopName: 'Fresh Mart',
    profileImage: 'https://via.placeholder.com/150?text=Fresh+Mart',
    description: 'Organic products retailer',
    yearsInBusiness: 5
  },
  {
    name: 'Green Store Delhi',
    email: 'supermarket2@example.com',
    phone: '9123456790',
    password: 'SecurePass@123',
    role: 'supermarket',
    location: 'Delhi',
    shopName: 'Green Store',
    profileImage: 'https://via.placeholder.com/150?text=Green+Store',
    description: 'Premium organic supermarket',
    yearsInBusiness: 7
  },
  {
    name: 'Healthy Choices Bangalore',
    email: 'supermarket3@example.com',
    phone: '9123456791',
    password: 'SecurePass@123',
    role: 'supermarket',
    location: 'Bangalore, Karnataka',
    shopName: 'Healthy Choices',
    profileImage: 'https://via.placeholder.com/150?text=Healthy+Choices',
    description: 'Farm-to-table produce',
    yearsInBusiness: 4
  }
];

const admin = {
  name: 'Admin User',
  email: 'admin@example.com',
  phone: '9000000000',
  password: 'AdminSecure@123',
  role: 'admin',
  profileImage: 'https://via.placeholder.com/150?text=Admin'
};

/**
 * Product data - linked to farmers
 * Will be created with actual farmer IDs during seeding
 */
const getProducts = (farmerIds) => [
  // Farmer 1 (Raj Kumar) - Dairy Products
  {
    name: 'Fresh Milk (1L)',
    description: 'Pure cow milk, directly from farm',
    category: 'Dairy',
    farmerId: farmerIds[0],
    price: 50,
    quantity: 500,
    unit: 'Liter',
    image: 'https://via.placeholder.com/300x200?text=Fresh+Milk',
    rating: 4.5,
    totalReviews: 45,
    harvested: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) // 1 day ago
  },
  {
    name: 'Paneer (500g)',
    description: 'Fresh homemade paneer',
    category: 'Dairy',
    farmerId: farmerIds[0],
    price: 250,
    quantity: 200,
    unit: 'Gram',
    image: 'https://via.placeholder.com/300x200?text=Paneer',
    rating: 4.8,
    totalReviews: 62,
    harvested: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
  },
  {
    name: 'Ghee (500ml)',
    description: 'Pure cow ghee, traditionally made',
    category: 'Dairy',
    farmerId: farmerIds[0],
    price: 400,
    quantity: 100,
    unit: 'Milliliter',
    image: 'https://via.placeholder.com/300x200?text=Ghee',
    rating: 4.9,
    totalReviews: 78,
    harvested: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
  },

  // Farmer 2 (Priya) - Vegetables
  {
    name: 'Tomatoes (1kg)',
    description: 'Ripe red tomatoes, pesticide-free',
    category: 'Vegetables',
    farmerId: farmerIds[1],
    price: 40,
    quantity: 1000,
    unit: 'Kilogram',
    image: 'https://via.placeholder.com/300x200?text=Tomatoes',
    rating: 4.3,
    totalReviews: 35,
    harvested: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
  },
  {
    name: 'Spinach (500g)',
    description: 'Fresh green spinach, early morning harvest',
    category: 'Vegetables',
    farmerId: farmerIds[1],
    price: 30,
    quantity: 500,
    unit: 'Gram',
    image: 'https://via.placeholder.com/300x200?text=Spinach',
    rating: 4.6,
    totalReviews: 42,
    harvested: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
  },
  {
    name: 'Onions (1kg)',
    description: 'Fresh white onions',
    category: 'Vegetables',
    farmerId: farmerIds[1],
    price: 45,
    quantity: 800,
    unit: 'Kilogram',
    image: 'https://via.placeholder.com/300x200?text=Onions',
    rating: 4.2,
    totalReviews: 28,
    harvested: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
  },
  {
    name: 'Bell Peppers Mix (500g)',
    description: 'Assorted colored bell peppers',
    category: 'Vegetables',
    farmerId: farmerIds[1],
    price: 80,
    quantity: 300,
    unit: 'Gram',
    image: 'https://via.placeholder.com/300x200?text=Bell+Peppers',
    rating: 4.7,
    totalReviews: 51,
    harvested: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
  },

  // Farmer 3 (Arjun) - Grains
  {
    name: 'Basmati Rice (1kg)',
    description: 'Premium basmati rice, long grain',
    category: 'Grains',
    farmerId: farmerIds[2],
    price: 120,
    quantity: 2000,
    unit: 'Kilogram',
    image: 'https://via.placeholder.com/300x200?text=Basmati+Rice',
    rating: 4.8,
    totalReviews: 95,
    harvested: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)
  },
  {
    name: 'Wheat Flour (1kg)',
    description: 'Fresh ground wheat flour',
    category: 'Grains',
    farmerId: farmerIds[2],
    price: 45,
    quantity: 1500,
    unit: 'Kilogram',
    image: 'https://via.placeholder.com/300x200?text=Wheat+Flour',
    rating: 4.5,
    totalReviews: 68,
    harvested: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  },
  {
    name: 'Lentils (500g)',
    description: 'Dried red lentils, protein-rich',
    category: 'Grains',
    farmerId: farmerIds[2],
    price: 80,
    quantity: 800,
    unit: 'Gram',
    image: 'https://via.placeholder.com/300x200?text=Lentils',
    rating: 4.6,
    totalReviews: 55,
    harvested: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000)
  },

  // Farmer 4 (Isha) - Fruits
  {
    name: 'Fresh Apples (1kg)',
    description: 'Crisp red apples, hand-picked',
    category: 'Fruits',
    farmerId: farmerIds[3],
    price: 200,
    quantity: 400,
    unit: 'Kilogram',
    image: 'https://via.placeholder.com/300x200?text=Apples',
    rating: 4.9,
    totalReviews: 112,
    harvested: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
  },
  {
    name: 'Bananas (1 Dozen)',
    description: 'Golden ripe bananas',
    category: 'Fruits',
    farmerId: farmerIds[3],
    price: 60,
    quantity: 600,
    unit: 'Dozen',
    image: 'https://via.placeholder.com/300x200?text=Bananas',
    rating: 4.4,
    totalReviews: 40,
    harvested: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
  },
  {
    name: 'Strawberries (500g)',
    description: 'Fresh red strawberries, pesticide-free',
    category: 'Fruits',
    farmerId: farmerIds[3],
    price: 150,
    quantity: 250,
    unit: 'Gram',
    image: 'https://via.placeholder.com/300x200?text=Strawberries',
    rating: 4.8,
    totalReviews: 89,
    harvested: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
  },

  // Farmer 5 (Vikram) - Mixed
  {
    name: 'Carrot (1kg)',
    description: 'Fresh orange carrots',
    category: 'Vegetables',
    farmerId: farmerIds[4],
    price: 50,
    quantity: 700,
    unit: 'Kilogram',
    image: 'https://via.placeholder.com/300x200?text=Carrots',
    rating: 4.5,
    totalReviews: 38,
    harvested: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
  },
  {
    name: 'Broccoli (500g)',
    description: 'Fresh green broccoli, high quality',
    category: 'Vegetables',
    farmerId: farmerIds[4],
    price: 90,
    quantity: 350,
    unit: 'Gram',
    image: 'https://via.placeholder.com/300x200?text=Broccoli',
    rating: 4.7,
    totalReviews: 47,
    harvested: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
  },
  {
    name: 'Honey (500ml)',
    description: 'Pure raw honey, from our apiaries',
    category: 'Other',
    farmerId: farmerIds[4],
    price: 250,
    quantity: 150,
    unit: 'Milliliter',
    image: 'https://via.placeholder.com/300x200?text=Honey',
    rating: 4.9,
    totalReviews: 75,
    harvested: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000)
  }
];

/**
 * Connect to MongoDB
 */
async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    process.exit(1);
  }
}

/**
 * Hash password
 */
async function hashPassword(password) {
  const salt = await bcryptjs.genSalt(10);
  return await bcryptjs.hash(password, salt);
}

/**
 * Clear existing data
 */
async function clearData() {
  try {
    await User.deleteMany({});
    await Product.deleteMany({});
    await Cart.deleteMany({});
    await Order.deleteMany({});
    await Review.deleteMany({});
    await Wishlist.deleteMany({});
    console.log('✅ Cleared existing data');
  } catch (error) {
    console.error('❌ Error clearing data:', error.message);
  }
}

/**
 * Seed farmers
 */
async function seedFarmers() {
  const hashedPassword = await hashPassword('SecurePass@123');
  const farmerDocs = farmers.map(farmer => ({
    ...farmer,
    password: hashedPassword
  }));

  const createdFarmers = await User.insertMany(farmerDocs);
  console.log(`✅ Seeded ${createdFarmers.length} farmers`);
  return createdFarmers.map(f => f._id);
}

/**
 * Seed supermarkets
 */
async function seedSupermarkets() {
  const hashedPassword = await hashPassword('SecurePass@123');
  const supermarketDocs = supermarkets.map(sm => ({
    ...sm,
    password: hashedPassword
  }));

  const createdSupermarkets = await User.insertMany(supermarketDocs);
  console.log(`✅ Seeded ${createdSupermarkets.length} supermarkets`);
  return createdSupermarkets.map(s => s._id);
}

/**
 * Seed admin
 */
async function seedAdmin() {
  const hashedPassword = await hashPassword('AdminSecure@123');
  const adminDoc = {
    ...admin,
    password: hashedPassword
  };

  const createdAdmin = await User.create(adminDoc);
  console.log('✅ Seeded admin user');
  return createdAdmin._id;
}

/**
 * Seed products
 */
async function seedProducts(farmerIds) {
  const productsData = getProducts(farmerIds);
  const createdProducts = await Product.insertMany(productsData);
  console.log(`✅ Seeded ${createdProducts.length} products`);
  return createdProducts;
}

/**
 * Seed reviews
 */
async function seedReviews(products, supermarketIds) {
  const reviews = [];

  products.forEach((product, index) => {
    const reviewCount = Math.floor(Math.random() * 5) + 2;
    for (let i = 0; i < reviewCount; i++) {
      reviews.push({
        productId: product._id,
        supermarketId: supermarketIds[Math.floor(Math.random() * supermarketIds.length)],
        farmerId: product.farmerId,
        rating: Math.floor(Math.random() * 2) + 4, // 4-5 stars
        comment: [
          'Excellent product, very fresh!',
          'Great quality, will order again',
          'Highly satisfied with the purchase',
          'Very good, exactly as described',
          'Perfect! Highly recommended'
        ][Math.floor(Math.random() * 5)]
      });
    }
  });

  const createdReviews = await Review.insertMany(reviews);
  console.log(`✅ Seeded ${createdReviews.length} reviews`);
}

/**
 * Seed carts
 */
async function seedCarts(products, supermarketIds) {
  const carts = supermarketIds.map(supermarketId => ({
    supermarketId,
    items: [
      {
        productId: products[0]._id,
        farmerId: products[0].farmerId,
        quantity: 2,
        price: products[0].price
      },
      {
        productId: products[3]._id,
        farmerId: products[3].farmerId,
        quantity: 1,
        price: products[3].price
      }
    ]
  }));

  const createdCarts = await Cart.insertMany(carts);
  console.log(`✅ Seeded ${createdCarts.length} carts`);
}

/**
 * Seed orders
 */
async function seedOrders(products, supermarketIds, farmerIds) {
  const orders = [];

  supermarketIds.forEach((supermarketId, index) => {
    orders.push({
      supermarketId,
      farmerId: farmerIds[index % farmerIds.length],
      items: [
        {
          productId: products[index]._id,
          quantity: 2,
          price: products[index].price
        }
      ],
      totalAmount: products[index].price * 2,
      deliveryAddress: {
        street: `${100 + index} Market Street`,
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
        country: 'India'
      },
      paymentStatus: 'paid',
      status: 'delivered',
      razorpayOrderId: `order_${Date.now()}_${index}`,
      razorpayPaymentId: `pay_${Date.now()}_${index}`,
      createdAt: new Date(Date.now() - (index + 1) * 24 * 60 * 60 * 1000)
    });
  });

  const createdOrders = await Order.insertMany(orders);
  console.log(`✅ Seeded ${createdOrders.length} orders`);
}

/**
 * Seed wishlists
 */
async function seedWishlists(products, supermarketIds) {
  const wishlists = supermarketIds.map((supermarketId, index) => ({
    supermarketId,
    products: [
      products[index % products.length]._id,
      products[(index + 1) % products.length]._id
    ]
  }));

  const createdWishlists = await Wishlist.insertMany(wishlists);
  console.log(`✅ Seeded ${createdWishlists.length} wishlists`);
}

/**
 * Main seed function
 */
async function seed() {
  try {
    console.log('\n🌱 Starting database seeding...\n');

    await connectDB();
    await clearData();

    const farmerIds = await seedFarmers();
    const supermarketIds = await seedSupermarkets();
    await seedAdmin();

    const products = await seedProducts(farmerIds);
    await seedReviews(products, supermarketIds);
    await seedCarts(products, supermarketIds);
    await seedOrders(products, supermarketIds, farmerIds);
    await seedWishlists(products, supermarketIds);

    console.log('\n✅ Database seeding completed successfully!\n');
    console.log('📋 Test Credentials:');
    console.log('---');
    console.log('Farmer:');
    console.log('  Email: farmer.raj@example.com');
    console.log('  Password: SecurePass@123');
    console.log('---');
    console.log('Supermarket:');
    console.log('  Email: supermarket1@example.com');
    console.log('  Password: SecurePass@123');
    console.log('---');
    console.log('Admin:');
    console.log('  Email: admin@example.com');
    console.log('  Password: AdminSecure@123');
    console.log('---\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
}

// Run seed
seed();
