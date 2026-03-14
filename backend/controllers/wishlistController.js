/**
 * Wishlist Controller
 * Handles HTTP requests for wishlist management
 * Business logic delegated to WishlistService
 */

const WishlistService = require('../services/WishlistService');
const { sendErrorResponse } = require('../utils/errorHandler');
const { HTTP_STATUS, SUCCESS_MESSAGES } = require('../constants');

/**
 * Add product to wishlist
 * POST /api/wishlist
 * Auth required: Supermarket only
 */
exports.addToWishlist = async (req, res) => {
  try {
    const { id: supermarketId } = req.user;
    const { productId, farmerId } = req.body;

    if (!productId || !farmerId) {
      return sendErrorResponse(
        res,
        new Error('productId and farmerId are required'),
        HTTP_STATUS.BAD_REQUEST
      );
    }

    const wishlist = await WishlistService.addToWishlist(supermarketId, productId, farmerId);

    return res.status(HTTP_STATUS.OK).json({
      message: 'Added to wishlist',
      wishlist
    });
  } catch (err) {
    console.error('Add to wishlist error:', err.message);
    if (err.status === 'DUPLICATE') {
      return res.status(HTTP_STATUS.CONFLICT).json({ message: err.message });
    }
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Get supermarket's wishlist
 * GET /api/wishlist
 * Auth required: Supermarket only
 */
exports.getWishlist = async (req, res) => {
  try {
    const { id: supermarketId } = req.user;

    const wishlist = await WishlistService.getWishlist(supermarketId);

    return res.status(HTTP_STATUS.OK).json(wishlist);
  } catch (err) {
    console.error('Get wishlist error:', err.message);
    return sendErrorResponse(res, err, HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Remove product from wishlist
 * POST /api/wishlist/remove
 * Auth required: Supermarket only
 */
exports.removeFromWishlist = async (req, res) => {
  try {
    const { id: supermarketId } = req.user;
    const { productId } = req.body;

    if (!productId) {
      return sendErrorResponse(
        res,
        new Error('productId is required'),
        HTTP_STATUS.BAD_REQUEST
      );
    }

    const wishlist = await WishlistService.removeFromWishlist(supermarketId, productId);

    return res.status(HTTP_STATUS.OK).json({
      message: 'Removed from wishlist',
      wishlist
    });
  } catch (err) {
    console.error('Remove from wishlist error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Clear entire wishlist
 * POST /api/wishlist/clear
 * Auth required: Supermarket only
 */
exports.clearWishlist = async (req, res) => {
  try {
    const { id: supermarketId } = req.user;

    const wishlist = await WishlistService.clearWishlist(supermarketId);

    return res.status(HTTP_STATUS.OK).json({
      message: 'Wishlist cleared',
      wishlist
    });
  } catch (err) {
    console.error('Clear wishlist error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Check if product is in wishlist
 * GET /api/wishlist/check/:productId
 * Auth required: Supermarket only
 */
exports.checkProductInWishlist = async (req, res) => {
  try {
    const { id: supermarketId } = req.user;
    const { productId } = req.params;

    const inWishlist = await WishlistService.isProductInWishlist(supermarketId, productId);

    return res.status(HTTP_STATUS.OK).json({
      productId,
      inWishlist
    });
  } catch (err) {
    console.error('Check wishlist error:', err.message);
    return sendErrorResponse(res, err, HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};
