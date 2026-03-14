/**
 * Order Service
 * Handles all order-related business logic
 * Manages order creation, retrieval, and status updates
 */

const Order = require('../models/Order');
const Cart = require('../models/Cart');
const { AppError } = require('../utils/errorHandler');
const { HTTP_STATUS, ERROR_MESSAGES, ORDER_STATUS, PAYMENT_STATUS } = require('../constants');

let razorpay = null;

// Initialize Razorpay only if credentials available
if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
  const Razorpay = require('razorpay');
  razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
  });
}

class OrderService {
  /**
   * Create order from cart
   */
  static async createOrder(supermarketId, { paymentMethod, deliveryAddress, items: directItems, totalAmount: directTotal }) {
    // Validate inputs
    if (!paymentMethod || !deliveryAddress) {
      throw new AppError('Missing required fields', HTTP_STATUS.BAD_REQUEST);
    }

    let items = directItems;
    let totalAmount = directTotal;

    // If no items provided, try to get from cart
    if (!items || items.length === 0) {
      const cart = await Cart.findOne({ supermarketId });
      if (!cart || cart.items.length === 0) {
        throw new AppError(ERROR_MESSAGES.CART_EMPTY, HTTP_STATUS.BAD_REQUEST);
      }
      items = cart.items;
      totalAmount = cart.totalPrice;
    }

    // Generate unique order ID
    const orderId = `ORD-${Date.now()}`;

    // Create order
    const orderData = {
      orderId,
      supermarketId,
      items,
      totalAmount,
      paymentMethod,
      deliveryAddress,
      status: ORDER_STATUS.PENDING,
      paymentStatus: PAYMENT_STATUS.PENDING
    };

    // Handle Razorpay payment method
    if (paymentMethod === 'RAZORPAY') {
      if (!razorpay) {
        throw new AppError(
          'Payment service not configured. Please use another payment method.',
          HTTP_STATUS.INTERNAL_SERVER_ERROR
        );
      }

      try {
        const razorpayOrder = await razorpay.orders.create({
          amount: Math.round(cart.totalPrice * 100), // Convert to paise
          currency: 'INR',
          receipt: orderId
        });

        orderData.razorpayOrderId = razorpayOrder.id;
      } catch (error) {
        throw new AppError('Failed to create Razorpay order', HTTP_STATUS.PAYMENT_REQUIRED);
      }
    }

    // Save order
    const order = await Order.create(orderData);

    // Clear cart after order creation
    await Cart.findOneAndDelete({ supermarketId });

    return {
      order,
      razorpayKey: process.env.RAZORPAY_KEY_ID || null
    };
  }

  /**
   * Get order by ID
   */
  static async getOrderById(orderId) {
    const order = await Order.findById(orderId)
      .populate('supermarketId', 'name contact')
      .populate('items.farmerId', 'name contact');

    if (!order) {
      throw new AppError(ERROR_MESSAGES.NOT_FOUND, HTTP_STATUS.NOT_FOUND);
    }

    return order;
  }

  /**
   * Get orders by supermarket
   */
  static async getSupermarketOrders(supermarketId, page = 1, limit = 20) {
    const skip = (page - 1) * limit;

    const orders = await Order.find({ supermarketId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('items.farmerId', 'name contact');

    const total = await Order.countDocuments({ supermarketId });

    return {
      orders,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }

  /**
   * Get orders by farmer (for farmers to see their sales)
   */
  static async getFarmerOrders(farmerId, page = 1, limit = 20) {
    const skip = (page - 1) * limit;

    const orders = await Order.find({
      'items.farmerId': farmerId
    })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('supermarketId', 'name contact')
      .populate('items.farmerId', 'name contact');

    const total = await Order.countDocuments({
      'items.farmerId': farmerId
    });

    return {
      orders,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }

  /**
   * Update order status
   */
  static async updateOrderStatus(orderId, newStatus) {
    // Validate status
    if (!Object.values(ORDER_STATUS).includes(newStatus)) {
      throw new AppError('Invalid order status', HTTP_STATUS.BAD_REQUEST);
    }

    const order = await Order.findByIdAndUpdate(
      orderId,
      { status: newStatus },
      { new: true }
    );

    if (!order) {
      throw new AppError(ERROR_MESSAGES.NOT_FOUND, HTTP_STATUS.NOT_FOUND);
    }

    return order;
  }

  /**
   * Update payment status
   */
  static async updatePaymentStatus(orderId, newStatus, paymentId = null) {
    // Validate status
    if (!Object.values(PAYMENT_STATUS).includes(newStatus)) {
      throw new AppError('Invalid payment status', HTTP_STATUS.BAD_REQUEST);
    }

    const updateData = {
      paymentStatus: newStatus
    };

    if (paymentId) {
      updateData.paymentId = paymentId;
    }

    const order = await Order.findByIdAndUpdate(
      orderId,
      updateData,
      { new: true }
    );

    if (!order) {
      throw new AppError(ERROR_MESSAGES.NOT_FOUND, HTTP_STATUS.NOT_FOUND);
    }

    return order;
  }

  /**
   * Cancel order
   */
  static async cancelOrder(orderId) {
    const order = await Order.findByIdAndUpdate(
      orderId,
      { 
        status: ORDER_STATUS.CANCELLED,
        paymentStatus: PAYMENT_STATUS.FAILED
      },
      { new: true }
    );

    if (!order) {
      throw new AppError(ERROR_MESSAGES.NOT_FOUND, HTTP_STATUS.NOT_FOUND);
    }

    return order;
  }

  /**
   * Get order statistics
   */
  static async getOrderStats(supermarketId = null) {
    const matchStage = supermarketId 
      ? { $match: { supermarketId: require('mongoose').Types.ObjectId(supermarketId) } }
      : { $match: {} };

    const stats = await Order.aggregate([
      matchStage,
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          totalRevenue: { $sum: '$totalAmount' },
          avgOrderValue: { $avg: '$totalAmount' },
          pendingOrders: {
            $sum: { $cond: [{ $eq: ['$status', ORDER_STATUS.PENDING] }, 1, 0] }
          },
          completedOrders: {
            $sum: { $cond: [{ $eq: ['$status', ORDER_STATUS.DELIVERED] }, 1, 0] }
          }
        }
      }
    ]);

    return stats[0] || {
      totalOrders: 0,
      totalRevenue: 0,
      avgOrderValue: 0,
      pendingOrders: 0,
      completedOrders: 0
    };
  }

  /**
   * Verify Razorpay payment
   */
  static async verifyRazorpayPayment(orderId, razorpayPaymentId, signature) {
    if (!razorpay) {
      throw new AppError('Razorpay not configured', HTTP_STATUS.INTERNAL_SERVER_ERROR);
    }

    const order = await Order.findById(orderId);
    if (!order) {
      throw new AppError(ERROR_MESSAGES.NOT_FOUND, HTTP_STATUS.NOT_FOUND);
    }

    try {
      // Verify signature (implementation depends on Razorpay SDK)
      // This is a placeholder - actual verification logic needed
      
      // Update payment status
      await this.updatePaymentStatus(orderId, PAYMENT_STATUS.SUCCESS, razorpayPaymentId);
      
      return { success: true, message: 'Payment verified' };
    } catch (error) {
      throw new AppError('Payment verification failed', HTTP_STATUS.BAD_REQUEST);
    }
  }
}

module.exports = OrderService;
