const mongoose = require('mongoose');

const wishlistSchema = new mongoose.Schema({
  supermarketId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: [
    {
      product: {
        id: mongoose.Schema.Types.ObjectId,
        name: String,
        price: Number,
        category: String
      },
      farmerId: mongoose.Schema.Types.ObjectId,
      addedAt: {
        type: Date,
        default: Date.now
      }
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Wishlist', wishlistSchema);
