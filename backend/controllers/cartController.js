/**
 * Cart Controller
 * Handles HTTP requests for shopping cart management
 * Business logic delegated to CartService
 */

const CartService = require('../services/CartService');
const { sendErrorResponse } = require('../utils/errorHandler');
const { HTTP_STATUS, SUCCESS_MESSAGES, ERROR_MESSAGES } = require('../constants');

/**
 * Add item to cart
 * POST /api/cart/add
 * Auth required: Supermarket only
 */
exports.addToCart = async (req, res) => {
  try {
    const { id: supermarketId } = req.user;
    const cart = await CartService.addToCart(supermarketId, req.body);

    return res.status(HTTP_STATUS.OK).json({
      message: 'Item added to cart',
      cart
    });
  } catch (err) {
    console.error('Add to cart error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Get shopping cart
 * GET /api/cart
 * Auth required: Supermarket only
 */
exports.getCart = async (req, res) => {
  try {
    const { id: supermarketId } = req.user;
    const cart = await CartService.getCart(supermarketId);

    return res.status(HTTP_STATUS.OK).json({
      cart,
      itemCount: cart.items.length
    });
  } catch (err) {
    console.error('Get cart error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Update cart item quantity
 * POST /api/cart/update
 * Auth required: Supermarket only
 */
exports.updateCartItem = async (req, res) => {
  try {
    const { id: supermarketId } = req.user;
    const cart = await CartService.updateCartItem(supermarketId, req.body);

    return res.status(HTTP_STATUS.OK).json({
      message: SUCCESS_MESSAGES.CART_UPDATED,
      cart
    });
  } catch (err) {
    console.error('Update cart item error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Remove item from cart
 * POST /api/cart/remove
 * Auth required: Supermarket only
 */
exports.removeFromCart = async (req, res) => {
  try {
    const { id: supermarketId } = req.user;
    const cart = await CartService.removeFromCart(supermarketId, req.body);

    return res.status(HTTP_STATUS.OK).json({
      message: 'Item removed from cart',
      cart
    });
  } catch (err) {
    console.error('Remove from cart error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Clear entire cart
 * POST /api/cart/clear
 * Auth required: Supermarket only
 */
exports.clearCart = async (req, res) => {
  try {
    const { id: supermarketId } = req.user;
    const result = await CartService.clearCart(supermarketId);

    return res.status(HTTP_STATUS.OK).json(result);
  } catch (err) {
    console.error('Clear cart error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};
