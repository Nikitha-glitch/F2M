const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema({
  product: {
    id: mongoose.Schema.Types.ObjectId,
    name: String,
    price: Number,
    category: String
  },
  farmerId: mongoose.Schema.Types.ObjectId,
  quantity: Number,
  pricePerKg: Number
});

const cartSchema = new mongoose.Schema({
  supermarketId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: [cartItemSchema],
  totalPrice: Number,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Cart', cartSchema);
