/**
 * Analytics Service
 * Handles all analytics-related business logic
 * Includes: farmer analytics, admin analytics, transaction tracking
 */

const Product = require('../models/Products');
const Order = require('../models/Order');
const Review = require('../models/Review');
const { User } = require('../models/User');

/**
 * Get comprehensive analytics for a farmer
 * @param {String} farmerId - Farmer ID
 * @returns {Object} Farmer analytics data
 */
exports.getFarmerAnalytics = async (farmerId) => {
  // Get all farmer products
  const products = await Product.find({ farmerId });
  const totalProducts = products.length;
  const totalQuantity = products.reduce((sum, p) => sum + (p.quantity || 0), 0);

  // Get all orders containing farmer's products
  const orders = await Order.find({ 'items.farmerId': farmerId })
    .populate('supermarketId', 'name email')
    .select('status items createdAt totalAmount paymentStatus');

  const totalOrders = orders.length;

  // Calculate total revenue
  const totalRevenue = orders.reduce((sum, order) => {
    const farmerItems = order.items.filter(
      item => item.farmerId.toString() === farmerId
    );
    return sum + farmerItems.reduce((itemSum, item) => itemSum + (item.subtotal || 0), 0);
  }, 0);

  // Orders by status
  const statusMap = {};
  orders.forEach(order => {
    statusMap[order.status] = (statusMap[order.status] || 0) + 1;
  });
  const ordersByStatus = Object.entries(statusMap).map(([status, count]) => ({
    status,
    count
  }));

  // Get farmer reviews
  const reviews = await Review.find({ farmerId })
    .populate('supermarketId', 'name email');

  const avgRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(2)
    : 0;

  // Top selling products
  const productSalesMap = {};
  orders.forEach(order => {
    order.items.forEach(item => {
      if (item.farmerId.toString() === farmerId) {
        const productKey = item.product?.name || item.productName || 'Unknown';
        if (!productSalesMap[productKey]) {
          productSalesMap[productKey] = {
            productName: productKey,
            category: item.category,
            orderCount: 0,
            totalRevenue: 0,
            totalQuantity: 0
          };
        }
        productSalesMap[productKey].orderCount += 1;
        productSalesMap[productKey].totalRevenue += item.subtotal || 0;
        productSalesMap[productKey].totalQuantity += item.quantity || 0;
      }
    });
  });

  const topProducts = Object.values(productSalesMap)
    .sort((a, b) => b.totalRevenue - a.totalRevenue)
    .slice(0, 5);

  // Monthly sales trend (last 12 months)
  const monthlySalesMap = {};
  orders.forEach(order => {
    const date = new Date(order.createdAt);
    const monthYear = date.toISOString().substring(0, 7); // YYYY-MM
    const farmerRevenue = order.items
      .filter(item => item.farmerId.toString() === farmerId)
      .reduce((sum, item) => sum + (item.subtotal || 0), 0);

    if (!monthlySalesMap[monthYear]) {
      monthlySalesMap[monthYear] = { month: monthYear, totalRevenue: 0, orderCount: 0 };
    }
    monthlySalesMap[monthYear].totalRevenue += farmerRevenue;
    monthlySalesMap[monthYear].orderCount += 1;
  });

  const monthlySales = Object.values(monthlySalesMap)
    .sort((a, b) => new Date(a.month) - new Date(b.month))
    .slice(-12);

  return {
    summary: {
      totalProducts,
      totalQuantity,
      totalOrders,
      totalRevenue: parseFloat(totalRevenue.toFixed(2)),
      avgRating: parseFloat(avgRating),
      reviewCount: reviews.length
    },
    ordersByStatus,
    topProducts,
    monthlySales,
    reviews: reviews.map(r => ({
      rating: r.rating,
      productQuality: r.productQuality || 0,
      delivery: r.delivery || 0,
      communication: r.communication || 0,
      comment: r.comment || '',
      supermarketName: r.supermarketId?.name,
      createdAt: r.createdAt
    }))
  };
};

/**
 * Get comprehensive admin analytics for the platform
 * @returns {Object} Admin analytics data
 */
exports.getAdminAnalytics = async () => {
  // User statistics
  const farmers = await User.countDocuments({ role: 'farmer' });
  const supermarkets = await User.countDocuments({ role: 'supermarket' });

  // Product statistics
  const totalProducts = await Product.countDocuments();
  const totalQuantityData = await Product.aggregate([
    { $group: { _id: null, total: { $sum: '$quantity' } } }
  ]);
  const totalQuantity = totalQuantityData[0]?.total || 0;

  // Get all orders
  const orders = await Order.find();
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);

  // Payment statistics
  const paymentMethods = {};
  const paymentStatuses = {};
  orders.forEach(order => {
    paymentMethods[order.paymentMethod || 'UNKNOWN'] = 
      (paymentMethods[order.paymentMethod || 'UNKNOWN'] || 0) + 1;
    paymentStatuses[order.paymentStatus || 'PENDING'] = 
      (paymentStatuses[order.paymentStatus || 'PENDING'] || 0) + 1;
  });

  // Success rate
  const successfulOrders = Object.values(paymentStatuses)['SUCCESS'] || 0;
  const successRate = totalOrders > 0 
    ? ((successfulOrders / totalOrders) * 100).toFixed(2)
    : 0;

  // Orders by status
  const ordersByStatus = {};
  orders.forEach(order => {
    ordersByStatus[order.status] = (ordersByStatus[order.status] || 0) + 1;
  });

  // Review statistics
  const totalReviews = await Review.countDocuments();
  const avgRatingData = await Review.aggregate([
    { $group: { _id: null, avgRating: { $avg: '$rating' } } }
  ]);
  const avgPlatformRating = avgRatingData[0]?.avgRating || 0;

  return {
    users: {
      farmers,
      supermarkets,
      total: farmers + supermarkets
    },
    products: {
      total: totalProducts,
      totalQuantity
    },
    orders: {
      total: totalOrders,
      totalRevenue: parseFloat(totalRevenue.toFixed(2)),
      avgOrderValue: totalOrders > 0 
        ? parseFloat((totalRevenue / totalOrders).toFixed(2))
        : 0,
      successRate: parseFloat(successRate),
      byStatus: ordersByStatus,
      paymentMethods,
      paymentStatuses
    },
    reviews: {
      total: totalReviews,
      avgRating: parseFloat(avgPlatformRating.toFixed(2))
    }
  };
};

/**
 * Get recent transactions with details
 * @param {Number} limit - Number of transactions to return
 * @returns {Array} Recent transactions
 */
exports.getRecentTransactions = async (limit = 20) => {
  const transactions = await Order.find()
    .populate('supermarketId', 'name contact email')
    .sort({ createdAt: -1 })
    .limit(limit)
    .select('orderId totalAmount paymentStatus status createdAt supermarketId itemCount');

  return transactions.map(t => ({
    orderId: t.orderId,
    totalAmount: t.totalAmount,
    paymentStatus: t.paymentStatus,
    orderStatus: t.status,
    supermarketName: t.supermarketId?.name,
    supermarketContact: t.supermarketId?.contact,
    itemCount: t.items?.length || 0,
    createdAt: t.createdAt
  }));
};

/**
 * Get sales trend data for specified period
 * @param {Number} months - Number of months to analyze (default 12)
 * @returns {Object} Sales trend data
 */
exports.getSalesTrend = async (months = 12) => {
  const startDate = new Date();
  startDate.setMonth(startDate.getMonth() - months);

  const trendData = await Order.aggregate([
    {
      $match: {
        createdAt: { $gte: startDate },
        paymentStatus: 'SUCCESS'
      }
    },
    {
      $group: {
        _id: {
          $dateToString: { format: '%Y-%m', date: '$createdAt' }
        },
        totalRevenue: { $sum: '$totalAmount' },
        orderCount: { $sum: 1 }
      }
    },
    {
      $sort: { _id: 1 }
    }
  ]);

  return trendData.map(item => ({
    month: item._id,
    revenue: parseFloat(item.totalRevenue.toFixed(2)),
    orders: item.orderCount
  }));
};
