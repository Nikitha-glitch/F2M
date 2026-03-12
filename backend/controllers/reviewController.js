const Review = require('../models/Review');
const Order = require('../models/Order');
const Product = require('../models/Products');

// Add review
exports.addReview = async (req, res) => {
  try {
    const { supermarketId } = req.user;
    const { farmerId, orderId, rating, comment, productQuality, delivery, communication } = req.body;

    if (!farmerId || !rating) {
      return res.status(400).json({ message: 'farmerId and rating are required' });
    }

    const review = new Review({
      farmerId,
      supermarketId,
      orderId,
      rating,
      comment,
      productQuality,
      delivery,
      communication
    });

    await review.save();
    res.status(201).json({ message: 'Review added', review });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get farmer reviews
exports.getFarmerReviews = async (req, res) => {
  try {
    const { farmerId } = req.params;
    const reviews = await Review.find({ farmerId }).sort({ createdAt: -1 });
    
    const avgRating = reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(2)
      : 0;

    res.status(200).json({
      reviews,
      stats: {
        totalReviews: reviews.length,
        avgRating,
        avgProductQuality: reviews.length > 0 
          ? (reviews.reduce((sum, r) => sum + (r.productQuality || 0), 0) / reviews.length).toFixed(2)
          : 0,
        avgDelivery: reviews.length > 0
          ? (reviews.reduce((sum, r) => sum + (r.delivery || 0), 0) / reviews.length).toFixed(2)
          : 0
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all reviews
exports.getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate('farmerId', 'name')
      .populate('supermarketId', 'name')
      .sort({ createdAt: -1 });

    res.status(200).json({ reviews });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
