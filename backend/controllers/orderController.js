/**
 * Order Controller
 * Handles HTTP requests for order management
 * Business logic delegated to OrderService
 */

const OrderService = require('../services/OrderService');
const { sendErrorResponse } = require('../utils/errorHandler');
const { HTTP_STATUS, SUCCESS_MESSAGES, PAYMENT_STATUS } = require('../constants');

/**
 * Create order from cart
 * POST /api/orders
 * Auth required: Supermarket only
 */
exports.createOrder = async (req, res) => {
  try {
    const { id: supermarketId } = req.user;
    const result = await OrderService.createOrder(supermarketId, req.body);

    return res.status(HTTP_STATUS.CREATED).json({
      message: SUCCESS_MESSAGES.ORDER_CREATED,
      ...result
    });
  } catch (err) {
    console.error('Create order error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Get orders for authenticated user
 * GET /api/orders
 * Auth required: Both farmers and supermarkets
 * - Supermarket: gets their orders
 * - Farmer: gets orders containing their products
 */
exports.getUserOrders = async (req, res) => {
  try {
    const { id: userId, role } = req.user;
    const { page = 1, limit = 20 } = req.query;

    let result;
    if (role === 'supermarket') {
      result = await OrderService.getSupermarketOrders(userId, parseInt(page), parseInt(limit));
    } else if (role === 'farmer') {
      result = await OrderService.getFarmerOrders(userId, parseInt(page), parseInt(limit));
    } else {
      throw new Error('Invalid user role');
    }

    return res.status(HTTP_STATUS.OK).json(result);
  } catch (err) {
    console.error('Get orders error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Get single order by ID
 * GET /api/orders/:id
 * Auth required: Yes (user must be part of the order)
 */
exports.getOrderById = async (req, res) => {
  try {
    const { id: orderId } = req.params;
    const order = await OrderService.getOrderById(orderId);

    return res.status(HTTP_STATUS.OK).json({
      order
    });
  } catch (err) {
    console.error('Get order error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Update order status
 * PUT /api/orders/:id/status
 * Auth required: Admin only
 */
exports.updateOrderStatus = async (req, res) => {
  try {
    const { id: orderId } = req.params;
    const { status } = req.body;

    const order = await OrderService.updateOrderStatus(orderId, status);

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
 * Verify Razorpay payment
 * POST /api/orders/verify-payment
 * Auth required: Supermarket only
 */
exports.verifyPayment = async (req, res) => {
  try {
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;

    if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
      return sendErrorResponse(
        res,
        new Error('Missing payment verification details'),
        HTTP_STATUS.BAD_REQUEST
      );
    }

    // Verify signature using crypto
    const crypto = require('crypto');
    const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET);
    hmac.update(razorpayOrderId + '|' + razorpayPaymentId);
    const digest = hmac.digest('hex');

    if (digest !== razorpaySignature) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({
        message: 'Payment verification failed - Invalid signature'
      });
    }

    // Update payment status
    const order = await OrderService.updatePaymentStatus(
      razorpayOrderId,
      PAYMENT_STATUS.SUCCESS,
      razorpayPaymentId
    );

    return res.status(HTTP_STATUS.OK).json({
      message: 'Payment verified successfully',
      order
    });
  } catch (err) {
    console.error('Verify payment error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Cancel order
 * POST /api/orders/:id/cancel
 * Auth required: Supermarket or admin
 */
exports.cancelOrder = async (req, res) => {
  try {
    const { id: orderId } = req.params;
    const order = await OrderService.cancelOrder(orderId);

    return res.status(HTTP_STATUS.OK).json({
      message: 'Order cancelled successfully',
      order
    });
  } catch (err) {
    console.error('Cancel order error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};
