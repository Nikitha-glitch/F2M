/**
 * Review Service
 * Handles all review-related business logic
 * Includes: creating, retrieving, and calculating review statistics
 */

const Review = require('../models/Review');
const Product = require('../models/Products');
const { User } = require('../models/User');

/**
 * Add a review for a farmer and products
 * @param {String} farmerId - Farmer being reviewed
 * @param {String} supermarketId - Supermarket leaving review
 * @param {Number} rating - Overall rating (1-5)
 * @param {String} comment - Review comment
 * @param {Number} productQuality - Product quality rating
 * @param {Number} delivery - Delivery quality rating
 * @param {Number} communication - Communication rating
 * @returns {Object} Created review
 */
exports.addReview = async (farmerId, supermarketId, {
  rating,
  comment,
  productQuality,
  delivery,
  communication,
  orderId
}) => {
  if (!farmerId || !rating) {
    throw new Error('farmerId and rating are required');
  }

  if (rating < 1 || rating > 5) {
    throw new Error('Rating must be between 1 and 5');
  }

  // Verify farmer exists
  const farmer = await User.findOne({ _id: farmerId, role: 'farmer' });
  if (!farmer) {
    throw new Error('Farmer not found');
  }

  const review = new Review({
    farmerId,
    supermarketId,
    orderId,
    rating,
    comment: comment || '',
    productQuality: productQuality || rating,
    delivery: delivery || rating,
    communication: communication || rating
  });

  await review.save();

  // Update farmer's average rating
  await exports.updateFarmerRating(farmerId);

  return review;
};

/**
 * Get all reviews for a specific farmer with statistics
 * @param {String} farmerId - Farmer ID
 * @param {Number} page - Page number
 * @param {Number} limit - Items per page
 * @returns {Object} Reviews and statistics
 */
exports.getFarmerReviews = async (farmerId, page = 1, limit = 20) => {
  const skip = (page - 1) * limit;

  const reviews = await Review.find({ farmerId })
    .populate('supermarketId', 'name email')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Review.countDocuments({ farmerId });
  const allReviews = await Review.find({ farmerId });

  // Calculate statistics
  const stats = {
    totalReviews: allReviews.length,
    avgRating: allReviews.length > 0
      ? (allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length).toFixed(2)
      : 0,
    avgProductQuality: allReviews.length > 0
      ? (allReviews.reduce((sum, r) => sum + (r.productQuality || 0), 0) / allReviews.length).toFixed(2)
      : 0,
    avgDelivery: allReviews.length > 0
      ? (allReviews.reduce((sum, r) => sum + (r.delivery || 0), 0) / allReviews.length).toFixed(2)
      : 0,
    avgCommunication: allReviews.length > 0
      ? (allReviews.reduce((sum, r) => sum + (r.communication || 0), 0) / allReviews.length).toFixed(2)
      : 0
  };

  return {
    reviews,
    stats,
    pagination: {
      current: page,
      total: Math.ceil(total / limit),
      items: total
    }
  };
};

/**
 * Get all reviews across the platform with filtering
 * @param {Number} page - Page number
 * @param {Number} limit - Items per page
 * @param {Object} filter - Filter options (farmerId, minRating, etc.)
 * @returns {Object} All reviews with pagination
 */
exports.getAllReviews = async (page = 1, limit = 20, filter = {}) => {
  const skip = (page - 1) * limit;
  let query = {};

  // Apply filters
  if (filter.farmerId) {
    query.farmerId = filter.farmerId;
  }
  if (filter.minRating) {
    query.rating = { $gte: filter.minRating };
  }

  const reviews = await Review.find(query)
    .populate('farmerId', 'name email')
    .populate('supermarketId', 'name email')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Review.countDocuments(query);

  return {
    reviews,
    pagination: {
      current: page,
      total: Math.ceil(total / limit),
      items: total
    }
  };
};

/**
 * Update farmer's average rating based on all reviews
 * @param {String} farmerId - Farmer ID
 */
exports.updateFarmerRating = async (farmerId) => {
  const reviews = await Review.find({ farmerId });

  if (reviews.length === 0) return;

  const avgRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(2);

  await User.findByIdAndUpdate(
    farmerId,
    { rating: avgRating },
    { new: true }
  );
};

/**
 * Delete a review (by admin or review owner)
 * @param {String} reviewId - Review ID
 * @returns {Object} Deleted review
 */
exports.deleteReview = async (reviewId) => {
  const review = await Review.findByIdAndDelete(reviewId);

  if (!review) {
    throw new Error('Review not found');
  }

  // Update farmer rating after deletion
  await exports.updateFarmerRating(review.farmerId);

  return review;
};

/**
 * Get review by ID
 * @param {String} reviewId - Review ID
 * @returns {Object} Review with populated details
 */
exports.getReviewById = async (reviewId) => {
  const review = await Review.findById(reviewId)
    .populate('farmerId', 'name email')
    .populate('supermarketId', 'name email')
    .populate('orderId', 'orderId totalAmount');

  if (!review) {
    throw new Error('Review not found');
  }

  return review;
};
