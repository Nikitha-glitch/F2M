/**
 * Review Controller
 * Handles HTTP requests for review management
 * Business logic delegated to ReviewService
 */

const ReviewService = require('../services/ReviewService');
const { sendErrorResponse } = require('../utils/errorHandler');
const { HTTP_STATUS, SUCCESS_MESSAGES } = require('../constants');

/**
 * Add review for a farmer
 * POST /api/reviews
 * Auth required: Supermarket only
 */
exports.addReview = async (req, res) => {
  try {
    const { id: supermarketId } = req.user;
    const { farmerId, rating, comment, productQuality, delivery, communication, orderId } = req.body;

    if (!farmerId || !rating) {
      return sendErrorResponse(
        res,
        new Error('farmerId and rating are required'),
        HTTP_STATUS.BAD_REQUEST
      );
    }

    const review = await ReviewService.addReview(farmerId, supermarketId, {
      rating,
      comment,
      productQuality,
      delivery,
      communication,
      orderId
    });

    return res.status(HTTP_STATUS.CREATED).json({
      message: SUCCESS_MESSAGES.REVIEW_ADDED,
      review
    });
  } catch (err) {
    console.error('Add review error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Get all reviews for a specific farmer
 * GET /api/reviews/farmer/:id?page=1&limit=20
 * Auth required: No
 */
exports.getFarmerReviews = async (req, res) => {
  try {
    const { id: farmerId } = req.params;
    const { page = 1, limit = 20 } = req.query;

    const result = await ReviewService.getFarmerReviews(
      farmerId,
      parseInt(page),
      parseInt(limit)
    );

    return res.status(HTTP_STATUS.OK).json(result);
  } catch (err) {
    console.error('Get farmer reviews error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Get all reviews across platform
 * GET /api/reviews?page=1&limit=20&minRating=3
 * Auth required: Admin only
 */
exports.getAllReviews = async (req, res) => {
  try {
    const { page = 1, limit = 20, minRating } = req.query;
    const filter = minRating ? { minRating: parseInt(minRating) } : {};

    const result = await ReviewService.getAllReviews(
      parseInt(page),
      parseInt(limit),
      filter
    );

    return res.status(HTTP_STATUS.OK).json(result);
  } catch (err) {
    console.error('Get all reviews error:', err.message);
    return sendErrorResponse(res, err, HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Get specific review details
 * GET /api/reviews/:id
 * Auth required: No
 */
exports.getReviewById = async (req, res) => {
  try {
    const { id: reviewId } = req.params;

    const review = await ReviewService.getReviewById(reviewId);

    return res.status(HTTP_STATUS.OK).json(review);
  } catch (err) {
    console.error('Get review error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Delete review
 * DELETE /api/reviews/:id
 * Auth required: Admin or review owner
 */
exports.deleteReview = async (req, res) => {
  try {
    const { id: reviewId } = req.params;

    const review = await ReviewService.deleteReview(reviewId);

    return res.status(HTTP_STATUS.OK).json({
      message: 'Review deleted successfully',
      review
    });
  } catch (err) {
    console.error('Delete review error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};
