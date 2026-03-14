/**
 * Cart Service
 * Handles all cart-related business logic
 * Manages adding, updating, and removing items from cart
 */

const Cart = require('../models/Cart');
const Product = require('../models/Products');
const { AppError } = require('../utils/errorHandler');
const { isValidQuantity, isValidPrice } = require('../utils/validator');
const { HTTP_STATUS, ERROR_MESSAGES } = require('../constants');

class CartService {
  /**
   * Add item to cart
   */
  static async addToCart(supermarketId, { productId, farmerId, quantity, pricePerKg }) {
    // Validate inputs
    if (!productId || !quantity || !pricePerKg) {
      throw new AppError('Missing required fields', HTTP_STATUS.BAD_REQUEST);
    }

    if (!isValidQuantity(quantity)) {
      throw new AppError('Invalid quantity', HTTP_STATUS.BAD_REQUEST);
    }

    if (!isValidPrice(pricePerKg)) {
      throw new AppError('Invalid price', HTTP_STATUS.BAD_REQUEST);
    }

    // Verify product exists
    const product = await Product.findById(productId);
    if (!product) {
      throw new AppError(ERROR_MESSAGES.PRODUCT_NOT_FOUND, HTTP_STATUS.NOT_FOUND);
    }

    // Verify quantity available
    if (quantity > product.quantity) {
      throw new AppError(
        `Only ${product.quantity} ${product.unit} available`,
        HTTP_STATUS.BAD_REQUEST
      );
    }

    // Find or create cart
    let cart = await Cart.findOne({ supermarketId });
    if (!cart) {
      cart = new Cart({ supermarketId, items: [] });
    }

    // Check if item already in cart
    const existingItem = cart.items.find(
      item => item.product.id.toString() === productId && 
               item.farmerId.toString() === farmerId
    );

    if (existingItem) {
      // Update quantity
      const newQuantity = existingItem.quantity + quantity;
      if (newQuantity > product.quantity) {
        throw new AppError(
          `Only ${product.quantity} ${product.unit} available`,
          HTTP_STATUS.BAD_REQUEST
        );
      }
      existingItem.quantity = newQuantity;
    } else {
      // Add new item
      cart.items.push({
        product: {
          id: product._id,
          name: product.name,
          pricePerKg: product.pricePerKg,
          category: product.category
        },
        farmerId,
        quantity,
        pricePerKg
      });
    }

    // Recalculate total
    cart.totalPrice = this.calculateCartTotal(cart.items);
    cart.updatedAt = new Date();

    await cart.save();
    return cart;
  }

  /**
   * Get cart for supermarket
   */
  static async getCart(supermarketId) {
    let cart = await Cart.findOne({ supermarketId });
    
    if (!cart) {
      cart = {
        supermarketId,
        items: [],
        totalPrice: 0
      };
    }

    return cart;
  }

  /**
   * Update cart item quantity
   */
  static async updateCartItem(supermarketId, { productId, farmerId, quantity }) {
    // Validate
    if (quantity < 0) {
      throw new AppError('Quantity cannot be negative', HTTP_STATUS.BAD_REQUEST);
    }

    const cart = await Cart.findOne({ supermarketId });
    if (!cart) {
      throw new AppError(ERROR_MESSAGES.CART_EMPTY, HTTP_STATUS.NOT_FOUND);
    }

    const item = cart.items.find(
      i => i.product.id.toString() === productId && 
           i.farmerId.toString() === farmerId
    );

    if (!item) {
      throw new AppError('Item not in cart', HTTP_STATUS.NOT_FOUND);
    }

    if (quantity === 0) {
      // Remove item
      cart.items = cart.items.filter(
        i => !(i.product.id.toString() === productId && 
               i.farmerId.toString() === farmerId)
      );
    } else {
      // Update quantity
      const product = await Product.findById(productId);
      if (quantity > product.quantity) {
        throw new AppError(
          `Only ${product.quantity} ${product.unit} available`,
          HTTP_STATUS.BAD_REQUEST
        );
      }
      item.quantity = quantity;
    }

    // Recalculate total
    cart.totalPrice = this.calculateCartTotal(cart.items);
    cart.updatedAt = new Date();

    await cart.save();
    return cart;
  }

  /**
   * Remove item from cart
   */
  static async removeFromCart(supermarketId, { productId, farmerId }) {
    const cart = await Cart.findOne({ supermarketId });
    if (!cart) {
      throw new AppError(ERROR_MESSAGES.CART_EMPTY, HTTP_STATUS.NOT_FOUND);
    }

    cart.items = cart.items.filter(
      i => !(i.product.id.toString() === productId && 
             i.farmerId.toString() === farmerId)
    );

    cart.totalPrice = this.calculateCartTotal(cart.items);
    cart.updatedAt = new Date();

    await cart.save();
    return cart;
  }

  /**
   * Clear entire cart
   */
  static async clearCart(supermarketId) {
    const cart = await Cart.findOne({ supermarketId });
    if (cart) {
      await Cart.findByIdAndDelete(cart._id);
    }
    return { message: 'Cart cleared' };
  }

  /**
   * Calculate total price from items
   */
  static calculateCartTotal(items) {
    return items.reduce(
      (sum, item) => sum + (item.quantity * item.pricePerKg),
      0
    );
  }

  /**
   * Get cart item count
   */
  static async getCartItemCount(supermarketId) {
    const cart = await Cart.findOne({ supermarketId });
    if (!cart) return 0;
    
    return cart.items.reduce((count, item) => count + item.quantity, 0);
  }

  /**
   * Get grouped items by farmer
   */
  static getItemsByFarmer(cart) {
    const grouped = {};
    
    cart.items.forEach(item => {
      const farmerId = item.farmerId.toString();
      if (!grouped[farmerId]) {
        grouped[farmerId] = [];
      }
      grouped[farmerId].push(item);
    });

    return grouped;
  }
}

module.exports = CartService;
