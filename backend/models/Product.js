const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: [
      'Vegetables',
      'Fruits',
      'Leafy Vegetables',
      'Grains & Pulses',
      'Dairy Products',
      'Herbs & Spices'
    ]
  },
  qty: {
    type: Number,
    required: true,
    min: 0
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  description: {
    type: String,
    default: ''
  },
  farmer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  farmerName: {
    type: String
  },
  farmerContact: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
