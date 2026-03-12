const Product = require('../models/Products');
const Order = require('../models/Order');
const Review = require('../models/Review');
const { User } = require('../models/User');

// Farmer analytics
exports.getFarmerAnalytics = async (req, res) => {
  try {
    const farmerId = req.user.userId;

    // Total products
    const products = await Product.find({ farmerId });
    const totalProducts = products.length;
    const totalQuantity = products.reduce((sum, p) => sum + p.quantity, 0);

    // Total sales (orders containing farmer's products)
    const orders = await Order.find({ 'items.farmerId': farmerId }).populate('supermarketId', 'name email');
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => {
      const farmerItems = order.items.filter(item => item.farmerId.toString() === farmerId);
      return sum + farmerItems.reduce((itemSum, item) => itemSum + item.subtotal, 0);
    }, 0);

    // Orders by status
    const ordersByStatus = [];
    const statusMap = {};
    orders.forEach(order => {
      statusMap[order.status] = (statusMap[order.status] || 0) + 1;
    });
    Object.entries(statusMap).forEach(([status, count]) => {
      ordersByStatus.push({ _id: status, count });
    });

    // Reviews with population
    const reviews = await Review.find({ farmerId }).populate('supermarketId', 'name email');
    const avgRating = reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(2)
      : 0;

    // Top products
    const productSalesMap = {};
    orders.forEach(order => {
      order.items.forEach(item => {
        if (item.farmerId.toString() === farmerId) {
          const productKey = item.product?.name || item.productName || 'Unknown';
          if (!productSalesMap[productKey]) {
            productSalesMap[productKey] = {
              _id: { productName: productKey, category: item.category },
              orderCount: 0,
              totalRevenue: 0
            };
          }
          productSalesMap[productKey].orderCount += 1;
          productSalesMap[productKey].totalRevenue += item.subtotal;
        }
      });
    });

    const topProducts = Object.values(productSalesMap)
      .sort((a, b) => b.totalRevenue - a.totalRevenue)
      .slice(0, 5);

    // Monthly sales
    const monthlySalesMap = {};
    orders.forEach(order => {
      const date = new Date(order.createdAt);
      const monthYear = date.toISOString().substring(0, 7); // YYYY-MM
      const farmerRevenue = order.items
        .filter(item => item.farmerId.toString() === farmerId)
        .reduce((sum, item) => sum + item.subtotal, 0);
      
      if (!monthlySalesMap[monthYear]) {
        monthlySalesMap[monthYear] = { _id: monthYear, totalRevenue: 0 };
      }
      monthlySalesMap[monthYear].totalRevenue += farmerRevenue;
    });

    const monthlySales = Object.values(monthlySalesMap).sort((a, b) => 
      new Date(a._id) - new Date(b._id)
    ).slice(-12); // Last 12 months

    res.status(200).json({
      analytics: {
        totalProducts,
        totalQuantity,
        totalOrders,
        totalRevenue,
        avgRating: parseFloat(avgRating),
        reviewCount: reviews.length,
        ordersByStatus,
        topProducts,
        monthlySales,
        reviews: reviews.map(r => ({
          rating: r.rating,
          productQuality: r.productQuality,
          delivery: r.delivery,
          communication: r.communication,
          comment: r.comment,
          supermarketId: r.supermarketId
        }))
      }
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Admin analytics
exports.getAdminAnalytics = async (req, res) => {
  try {
    // Total users
    const { User: UserModel } = require('../models/User');
    const farmers = await UserModel.countDocuments({ role: 'farmer' });
    const supermarkets = await UserModel.countDocuments({ role: 'supermarket' });

    // Total products
    const products = await Product.countDocuments();
    const totalQuantity = await Product.aggregate([
      { $group: { _id: null, total: { $sum: '$quantity' } } }
    ]);

    // Orders analytics
    const orders = await Order.find();
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);

    // Payment methods
    const paymentMethods = {};
    orders.forEach(order => {
      paymentMethods[order.paymentMethod] = (paymentMethods[order.paymentMethod] || 0) + 1;
    });

    // Success rate
    const successfulOrders = orders.filter(o => o.paymentStatus === 'SUCCESS').length;
    const successRate = ((successfulOrders / totalOrders) * 100).toFixed(2);

    res.status(200).json({
      users: { farmers, supermarkets, total: farmers + supermarkets },
      products: {
        total: products,
        totalQuantity: totalQuantity[0]?.total || 0
      },
      orders: {
        total: totalOrders,
        totalRevenue,
        successRate,
        paymentMethods
      },
      platformStats: {
        avgOrderValue: (totalRevenue / totalOrders).toFixed(2),
        ordersByStatus: await getOrdersByStatus()
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

async function getOrdersByStatus() {
  const orders = await Order.find();
  const stats = {};
  orders.forEach(order => {
    stats[order.status] = (stats[order.status] || 0) + 1;
  });
  return stats;
}

// Recent transactions
exports.getRecentTransactions = async (req, res) => {
  try {
    const transactions = await Order.find()
      .populate('supermarketId', 'name contact')
      .sort({ createdAt: -1 })
      .limit(20);

    res.status(200).json({ transactions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
