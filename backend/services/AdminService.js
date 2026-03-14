/**
 * Admin Service
 * Handles all admin-related business logic
 * Includes: user management, analytics, platform statistics
 */

const { User } = require('../models/User');
const Order = require('../models/Order');
const Product = require('../models/Products');
const Review = require('../models/Review');

/**
 * Get all users separated by role
 * @returns {Object} Object with farmers and supermarkets arrays
 */
exports.getAllUsers = async () => {
  const farmers = await User.find({ role: 'farmer' }).select('-password');
  const supermarkets = await User.find({ role: 'supermarket' }).select('-password');

  return { farmers, supermarkets };
};

/**
 * Get all orders with pagination
 * @param {Number} page - Page number
 * @param {Number} limit - Items per page
 * @returns {Object} Paginated orders with metadata
 */
exports.getAllOrders = async (page = 1, limit = 20) => {
  const skip = (page - 1) * limit;

  const orders = await Order.find()
    .populate('supermarketId', 'name contact email')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Order.countDocuments();

  return {
    orders,
    pagination: {
      current: page,
      total: Math.ceil(total / limit),
      items: total
    }
  };
};

/**
 * Update order status by ID
 * @param {String} orderId - Order ID
 * @param {String} status - New status
 * @returns {Object} Updated order
 */
exports.updateOrderStatus = async (orderId, status) => {
  const validStatuses = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'];

  if (!validStatuses.includes(status)) {
    throw new Error(`Invalid status: ${status}`);
  }

  const order = await Order.findByIdAndUpdate(
    orderId,
    { status, updatedAt: new Date() },
    { new: true }
  ).populate('supermarketId', 'name email');

  if (!order) {
    throw new Error('Order not found');
  }

  return order;
};

/**
 * Suspend a user account
 * @param {String} userId - User ID to suspend
 * @returns {Object} Updated user
 */
exports.suspendUser = async (userId) => {
  const user = await User.findByIdAndUpdate(
    userId,
    { suspended: true, updatedAt: new Date() },
    { new: true }
  ).select('-password');

  if (!user) {
    throw new Error('User not found');
  }

  return user;
};

/**
 * Resume a suspended user account
 * @param {String} userId - User ID to resume
 * @returns {Object} Updated user
 */
exports.resumeUser = async (userId) => {
  const user = await User.findByIdAndUpdate(
    userId,
    { suspended: false, updatedAt: new Date() },
    { new: true }
  ).select('-password');

  if (!user) {
    throw new Error('User not found');
  }

  return user;
};

/**
 * Get comprehensive platform statistics
 * @returns {Object} Platform stats including counts and revenue
 */
exports.getPlatformStats = async () => {
  const totalFarmers = await User.countDocuments({ role: 'farmer' });
  const totalSupermarkets = await User.countDocuments({ role: 'supermarket' });
  const totalProducts = await Product.countDocuments();
  const totalOrders = await Order.countDocuments();
  const totalReviews = await Review.countDocuments();

  const revenueData = await Order.aggregate([
    { $match: { paymentStatus: 'SUCCESS' } },
    { $group: { _id: null, total: { $sum: '$totalAmount' } } }
  ]);

  const orderStats = await Order.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } }
  ]);

  return {
    users: { totalFarmers, totalSupermarkets },
    content: { totalProducts, totalReviews },
    orders: totalOrders,
    revenue: revenueData[0]?.total || 0,
    orderStats: orderStats.reduce((acc, item) => {
      acc[item._id] = item.count;
      return acc;
    }, {})
  };
};

/**
 * Get dashboard data for admin overview
 * @returns {Object} Recent orders, top farmers, order status breakdown
 */
exports.getDashboardData = async () => {
  // Recent orders (last 10)
  const recentOrders = await Order.find()
    .populate('supermarketId', 'name')
    .sort({ createdAt: -1 })
    .limit(10);

  // Top performing farmers
  const topFarmers = await Order.aggregate([
    { $unwind: '$items' },
    { $group: {
      _id: '$items.farmerId',
      totalSales: { $sum: '$items.subtotal' },
      itemsSold: { $sum: '$items.quantity' },
      orderCount: { $sum: 1 }
    }},
    { $sort: { totalSales: -1 } },
    { $limit: 5 },
    { $lookup: {
      from: 'users',
      localField: '_id',
      foreignField: '_id',
      as: 'farmerDetails'
    }},
    { $unwind: '$farmerDetails' },
    { $project: {
      farmerId: '$_id',
      farmerName: '$farmerDetails.name',
      totalSales: 1,
      itemsSold: 1,
      orderCount: 1
    }}
  ]);

  // Orders by status
  const ordersByStatus = await Order.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } }
  ]);

  return {
    recentOrders,
    topFarmers,
    ordersByStatus: ordersByStatus.reduce((acc, item) => {
      acc[item._id] = item.count;
      return acc;
    }, {})
  };
};

/**
 * Get user details with activity history
 * @param {String} userId - User ID
 * @returns {Object} User details and activity metrics
 */
exports.getUserDetails = async (userId) => {
  const user = await User.findById(userId).select('-password');

  if (!user) {
    throw new Error('User not found');
  }

  // Get user activity metrics based on role
  let metrics = {};

  if (user.role === 'farmer') {
    const totalProducts = await Product.countDocuments({ farmerId: userId });
    const totalSales = await Order.aggregate([
      { $unwind: '$items' },
      { $match: { 'items.farmerId': userId } },
      { $group: { _id: null, total: { $sum: '$items.subtotal' } } }
    ]);

    metrics = {
      totalProducts,
      totalSales: totalSales[0]?.total || 0,
      averageRating: user.rating || 0
    };
  } else if (user.role === 'supermarket') {
    const totalOrders = await Order.countDocuments({ supermarketId: userId });
    const totalSpent = await Order.aggregate([
      { $match: { supermarketId: userId } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);

    metrics = {
      totalOrders,
      totalSpent: totalSpent[0]?.total || 0
    };
  }

  return { user, metrics };
};
