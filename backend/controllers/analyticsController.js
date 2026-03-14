/**
 * Analytics Controller
 * Handles HTTP requests for analytics and reporting
 * Business logic delegated to AnalyticsService
 */

const AnalyticsService = require('../services/AnalyticsService');
const { sendErrorResponse } = require('../utils/errorHandler');
const { HTTP_STATUS } = require('../constants');

/**
 * Get farmer analytics
 * GET /api/analytics/farmer
 * Auth required: Farmer only
 */
exports.getFarmerAnalytics = async (req, res) => {
  try {
    const { id: farmerId } = req.user;

    const analytics = await AnalyticsService.getFarmerAnalytics(farmerId);

    return res.status(HTTP_STATUS.OK).json(analytics);
  } catch (err) {
    console.error('Get farmer analytics error:', err.message);
    return sendErrorResponse(res, err, HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Get admin platform analytics
 * GET /api/analytics/admin
 * Auth required: Admin only
 */
exports.getAdminAnalytics = async (req, res) => {
  try {
    const analytics = await AnalyticsService.getAdminAnalytics();

    return res.status(HTTP_STATUS.OK).json(analytics);
  } catch (err) {
    console.error('Get admin analytics error:', err.message);
    return sendErrorResponse(res, err, HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Get recent transactions
 * GET /api/analytics/transactions?limit=20
 * Auth required: Admin only
 */
exports.getRecentTransactions = async (req, res) => {
  try {
    const { limit = 20 } = req.query;

    const transactions = await AnalyticsService.getRecentTransactions(parseInt(limit));

    return res.status(HTTP_STATUS.OK).json({
      transactions,
      count: transactions.length
    });
  } catch (err) {
    console.error('Get transactions error:', err.message);
    return sendErrorResponse(res, err, HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Get sales trend data
 * GET /api/analytics/trend?months=12
 * Auth required: Admin only
 */
exports.getSalesTrend = async (req, res) => {
  try {
    const { months = 12 } = req.query;

    const trend = await AnalyticsService.getSalesTrend(parseInt(months));

    return res.status(HTTP_STATUS.OK).json({
      period: parseInt(months),
      data: trend
    });
  } catch (err) {
    console.error('Get sales trend error:', err.message);
    return sendErrorResponse(res, err, HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};
