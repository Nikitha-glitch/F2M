const mongoose = require('mongoose');

const VALID_CATEGORIES = [
  'Vegetables',
  'Fruits',
  'Leafy Vegetables',
  'Grains & Pulses',
  'Dairy Products',
  'Herbs & Spices'
];

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  contact: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['farmer', 'supermarket'], default: 'supermarket' },
  // Categories only for farmers - what they produce
  categories: {
    type: [String],
    enum: VALID_CATEGORIES,
    default: [],
    validate: {
      validator: function(v) {
        // Categories are only required for farmers
        if (this.role === 'farmer') {
          return Array.isArray(v) && v.length > 0;
        }
        return true;
      },
      message: 'Farmers must select at least one category'
    }
  },
  upi: { type: String },
  address: { type: String },
  pincode: { type: String },
  landmark: { type: String }
}, { timestamps: true });

module.exports = {
  User: mongoose.model('User', UserSchema),
  VALID_CATEGORIES
};
