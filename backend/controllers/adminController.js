const { User } = require('../models/User');
const Order = require('../models/Order');
const Product = require('../models/Products');
const Review = require('../models/Review');

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const farmers = await User.find({ role: 'farmer' }).select('-password');
    const supermarkets = await User.find({ role: 'supermarket' }).select('-password');

    res.status(200).json({ farmers, supermarkets });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all orders
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('supermarketId', 'name contact')
      .sort({ createdAt: -1 });

    res.status(200).json({ orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update order status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    const order = await Order.findByIdAndUpdate(
      orderId,
      { status, updatedAt: new Date() },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.status(200).json({ message: 'Order updated', order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Suspend user
exports.suspendUser = async (req, res) => {
  try {
    const { userId } = req.body;

    const user = await User.findByIdAndUpdate(
      userId,
      { suspended: true },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({ message: 'User suspended', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Platform statistics
exports.getPlatformStats = async (req, res) => {
  try {
    const totalFarmers = await User.countDocuments({ role: 'farmer' });
    const totalSupermarkets = await User.countDocuments({ role: 'supermarket' });
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalReviews = await Review.countDocuments();

    const totalRevenue = await Order.aggregate([
      { $match: { paymentStatus: 'SUCCESS' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);

    res.status(200).json({
      stats: {
        totalFarmers,
        totalSupermarkets,
        totalProducts,
        totalOrders,
        totalReviews,
        totalRevenue: totalRevenue[0]?.total || 0
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get dashboard data
exports.getDashboardData = async (req, res) => {
  try {
    const recentOrders = await Order.find()
      .populate('supermarketId', 'name')
      .sort({ createdAt: -1 })
      .limit(10);

    const topFarmers = await Order.aggregate([
      { $unwind: '$items' },
      { $group: {
          _id: '$items.farmerId',
          totalSales: { $sum: '$totalAmount' },
          orderCount: { $sum: 1 }
      }},
      { $sort: { totalSales: -1 } },
      { $limit: 5 }
    ]);

    const ordersByStatus = await Order.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    res.status(200).json({
      recentOrders,
      topFarmers,
      ordersByStatus
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
