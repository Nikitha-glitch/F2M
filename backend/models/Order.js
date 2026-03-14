const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  orderId: {
    type: String,
    unique: true,
    required: true,
    index: true  // Added: Index for order lookup
  },
  supermarketId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true  // Added: Index for finding orders by supermarket
  },
  items: [
    {
      product: {
        name: String,
        category: String,
        price: Number
      },
      farmerId: mongoose.Schema.Types.ObjectId,
      quantity: Number,
      pricePerKg: Number,
      subtotal: Number
    }
  ],
  totalAmount: {
    type: Number,
    required: true
  },
  paymentMethod: {
    type: String,
    enum: ['UPI', 'GPAY', 'PHONEPE', 'PAYTM', 'COD', 'RAZORPAY'],
    required: true
  },
  paymentStatus: {
    type: String,
    enum: ['PENDING', 'SUCCESS', 'FAILED'],
    default: 'PENDING',
    index: true  // Added: Index for payment status queries
  },
  paymentId: String,
  razorpayOrderId: String,
  deliveryAddress: {
    pincode: String,
    landmark: String
  },
  status: {
    type: String,
    enum: ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'],
    default: 'PENDING',
    index: true  // Added: Index for order status queries
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true  // Added: Index for sorting orders by date
  },
  deliveredAt: Date
});

module.exports = mongoose.model('Order', orderSchema);
