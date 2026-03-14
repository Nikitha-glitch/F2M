/**
 * Admin Controller
 * Handles HTTP requests for admin operations
 * Business logic delegated to AdminService
 */

const AdminService = require('../services/AdminService');
const { sendErrorResponse } = require('../utils/errorHandler');
const { HTTP_STATUS, SUCCESS_MESSAGES } = require('../constants');

/**
 * Get all users separated by role
 * GET /api/admin/users
 * Auth required: Admin only
 */
exports.getAllUsers = async (req, res) => {
  try {
    const result = await AdminService.getAllUsers();

    return res.status(HTTP_STATUS.OK).json(result);
  } catch (err) {
    console.error('Get all users error:', err.message);
    return sendErrorResponse(res, err, HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Get all orders with pagination
 * GET /api/admin/orders?page=1&limit=20
 * Auth required: Admin only
 */
exports.getAllOrders = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const result = await AdminService.getAllOrders(parseInt(page), parseInt(limit));

    return res.status(HTTP_STATUS.OK).json(result);
  } catch (err) {
    console.error('Get all orders error:', err.message);
    return sendErrorResponse(res, err, HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Update order status
 * PUT /api/admin/orders/:id/status
 * Auth required: Admin only
 */
exports.updateOrderStatus = async (req, res) => {
  try {
    const { id: orderId } = req.params;
    const { status } = req.body;

    if (!status) {
      return sendErrorResponse(
        res,
        new Error('Status is required'),
        HTTP_STATUS.BAD_REQUEST
      );
    }

    const order = await AdminService.updateOrderStatus(orderId, status);

    return res.status(HTTP_STATUS.OK).json({
      message: 'Order status updated',
      order
    });
  } catch (err) {
    console.error('Update order status error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Suspend user account
 * POST /api/admin/users/:id/suspend
 * Auth required: Admin only
 */
exports.suspendUser = async (req, res) => {
  try {
    const { id: userId } = req.params;

    const user = await AdminService.suspendUser(userId);

    return res.status(HTTP_STATUS.OK).json({
      message: 'User suspended successfully',
      user
    });
  } catch (err) {
    console.error('Suspend user error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Resume suspended user account
 * POST /api/admin/users/:id/resume
 * Auth required: Admin only
 */
exports.resumeUser = async (req, res) => {
  try {
    const { id: userId } = req.params;

    const user = await AdminService.resumeUser(userId);

    return res.status(HTTP_STATUS.OK).json({
      message: 'User resumed successfully',
      user
    });
  } catch (err) {
    console.error('Resume user error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Get platform statistics
 * GET /api/admin/stats
 * Auth required: Admin only
 */
exports.getPlatformStats = async (req, res) => {
  try {
    const stats = await AdminService.getPlatformStats();

    return res.status(HTTP_STATUS.OK).json(stats);
  } catch (err) {
    console.error('Get platform stats error:', err.message);
    return sendErrorResponse(res, err, HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Get admin dashboard data
 * GET /api/admin/dashboard
 * Auth required: Admin only
 */
exports.getDashboardData = async (req, res) => {
  try {
    const data = await AdminService.getDashboardData();

    return res.status(HTTP_STATUS.OK).json(data);
  } catch (err) {
    console.error('Get dashboard data error:', err.message);
    return sendErrorResponse(res, err, HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Get user details with activity metrics
 * GET /api/admin/users/:id/details
 * Auth required: Admin only
 */
exports.getUserDetails = async (req, res) => {
  try {
    const { id: userId } = req.params;

    const result = await AdminService.getUserDetails(userId);

    return res.status(HTTP_STATUS.OK).json(result);
  } catch (err) {
    console.error('Get user details error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};
