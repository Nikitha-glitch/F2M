const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  farmerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true  // Added: Index for faster farmer product queries
  },
  category: {
    type: String,
    enum: ['Vegetables', 'Fruits', 'Leafy Vegetables', 'Dairy Products', 'Grains & Pulses', 'Herbs & Spices'],
    required: true,
    index: true  // Added: Index for category filtering
  },
  name: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 0  // Added: Ensure non-negative quantity
  },
  unit: {
    type: String,
    default: 'kg'
  },
  pricePerKg: {
    type: Number,
    required: true,
    min: 0  // Added: Ensure non-negative price
  },
  image: {
    type: String,
    default: null
  },
  description: String,
  createdAt: {
    type: Date,
    default: Date.now,
    index: true  // Added: Index for sorting by date
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Composite index: Speed up queries filtering by farmer and category
productSchema.index({ farmerId: 1, category: 1 });

module.exports = mongoose.model('Product', productSchema);
