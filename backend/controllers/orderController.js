const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Razorpay = require('razorpay');
const emailService = require('../services/emailService');
const { User } = require('../models/User');

let razorpay = null;

// Initialize Razorpay only if credentials are available
if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
  razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
  });
}

// Create order from cart
exports.createOrder = async (req, res) => {
  try {
    const { supermarketId, userId } = req.user;
    const { paymentMethod, deliveryAddress } = req.body;

    if (!paymentMethod || !deliveryAddress) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Get cart
    const cart = await Cart.findOne({ supermarketId });
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    // Create order
    const orderId = `ORD-${Date.now()}`;
    const order = new Order({
      orderId,
      supermarketId,
      items: cart.items,
      totalAmount: cart.totalPrice,
      paymentMethod,
      deliveryAddress,
      status: 'PENDING'
    });

    if (paymentMethod === 'RAZORPAY') {
      // Create Razorpay order
      if (!razorpay) {
        return res.status(500).json({ message: 'Payment service not configured. Please use another payment method.' });
      }
      const razorpayOrder = await razorpay.orders.create({
        amount: cart.totalPrice * 100, // amount in paise
        currency: 'INR',
        receipt: orderId
      });

      order.razorpayOrderId = razorpayOrder.id;
    }

    await order.save();

    // Send order confirmation email to supermarket
    const supermarket = await User.findById(userId);
    if (supermarket && supermarket.email) {
      await emailService.sendOrderConfirmation(
        supermarket.email,
        supermarket.name,
        orderId,
        cart.totalPrice,
        cart.items.length
      );
    }

    // Clear cart
    await Cart.findOneAndDelete({ supermarketId });

    res.status(201).json({
      message: 'Order created',
      order,
      razorpayKey: process.env.RAZORPAY_KEY_ID
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user orders
exports.getUserOrders = async (req, res) => {
  try {
    const { userId, role } = req.user;

    let filter = {};
    if (role === 'supermarket') {
      filter.supermarketId = userId;
    } else {
      // For farmers, get orders containing their products
      filter['items.farmerId'] = userId;
    }

    const orders = await Order.find(filter).sort({ createdAt: -1 });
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

    res.status(200).json({ message: 'Order status updated', order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Verify payment
exports.verifyPayment = async (req, res) => {
  try {
    if (!process.env.RAZORPAY_KEY_SECRET) {
      return res.status(500).json({ message: 'Payment verification not configured' });
    }

    const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;

    // Verify signature
    const hmac = require('crypto').createHmac('sha256', process.env.RAZORPAY_KEY_SECRET);
    hmac.update(razorpayOrderId + '|' + razorpayPaymentId);
    const digest = hmac.digest('hex');

    if (digest !== razorpaySignature) {
      return res.status(400).json({ message: 'Payment verification failed' });
    }

    // Update order
    const order = await Order.findOneAndUpdate(
      { razorpayOrderId },
      {
        paymentStatus: 'SUCCESS',
        paymentId: razorpayPaymentId,
        status: 'CONFIRMED'
      },
      { new: true }
    ).populate('supermarketId', 'email name');

    // Send payment confirmation emails
    if (order) {
      // Email to supermarket
      if (order.supermarketId && order.supermarketId.email) {
        await emailService.sendOrderConfirmation(
          order.supermarketId.email,
          order.supermarketId.name,
          order.orderId,
          order.totalAmount,
          order.items.length
        );
      }

      // Send notification emails to farmers (async - no wait)
      const uniqueFarmerIds = [...new Set(order.items.map(item => item.farmerId.toString()))];
      uniqueFarmerIds.forEach(async (farmerId) => {
        try {
          const farmer = await User.findById(farmerId);
          if (farmer && farmer.email) {
            const farmerItems = order.items.filter(item => item.farmerId.toString() === farmerId);
            const farmerTotal = farmerItems.reduce((sum, item) => sum + item.subtotal, 0);
            await emailService.sendPaymentNotification(
              farmer.email,
              farmer.name,
              order.orderId,
              farmerTotal
            );
          }
        } catch (err) {
          console.error('Error sending farmer notification:', err);
        }
      });
    }

    res.status(200).json({
      message: 'Payment verified successfully',
      order
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
