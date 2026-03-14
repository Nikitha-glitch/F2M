/**
 * Wishlist Service
 * Handles all wishlist-related business logic
 * Includes: adding, removing, and retrieving wishlist items
 */

const Wishlist = require('../models/Wishlist');
const Product = require('../models/Products');

/**
 * Add product to wishlist
 * @param {String} supermarketId - Supermarket ID
 * @param {String} productId - Product ID to add
 * @param {String} farmerId - Farmer ID of product
 * @returns {Object} Updated wishlist
 */
exports.addToWishlist = async (supermarketId, productId, farmerId) => {
  // Verify product exists
  const product = await Product.findById(productId);
  if (!product) {
    throw new Error('Product not found');
  }

  // Get or create wishlist
  let wishlist = await Wishlist.findOne({ supermarketId });
  if (!wishlist) {
    wishlist = new Wishlist({ supermarketId, items: [] });
  }

  // Check if product already in wishlist
  const exists = wishlist.items.find(
    item => item.product.id.toString() === productId
  );

  if (exists) {
    throw { message: 'Product already in wishlist', status: 'DUPLICATE' };
  }

  // Add to wishlist
  wishlist.items.push({
    product: {
      id: product._id,
      name: product.name,
      pricePerKg: product.pricePerKg,
      category: product.category
    },
    farmerId
  });

  wishlist.updatedAt = new Date();
  await wishlist.save();

  return wishlist.populate('supermarketId', 'name email');
};

/**
 * Get supermarket's wishlist
 * @param {String} supermarketId - Supermarket ID
 * @returns {Object} Wishlist with items
 */
exports.getWishlist = async (supermarketId) => {
  const wishlist = await Wishlist.findOne({ supermarketId })
    .populate('supermarketId', 'name email');

  if (!wishlist) {
    return {
      supermarketId,
      items: []
    };
  }

  return wishlist;
};

/**
 * Remove product from wishlist
 * @param {String} supermarketId - Supermarket ID
 * @param {String} productId - Product ID to remove
 * @returns {Object} Updated wishlist
 */
exports.removeFromWishlist = async (supermarketId, productId) => {
  const wishlist = await Wishlist.findOne({ supermarketId });

  if (!wishlist) {
    throw new Error('Wishlist not found');
  }

  // Check if product exists in wishlist
  const itemExists = wishlist.items.find(
    item => item.product.id.toString() === productId
  );

  if (!itemExists) {
    throw new Error('Product not found in wishlist');
  }

  // Remove item
  wishlist.items = wishlist.items.filter(
    item => item.product.id.toString() !== productId
  );

  wishlist.updatedAt = new Date();
  await wishlist.save();

  return wishlist.populate('supermarketId', 'name email');
};

/**
 * Clear entire wishlist
 * @param {String} supermarketId - Supermarket ID
 * @returns {Object} Cleared wishlist
 */
exports.clearWishlist = async (supermarketId) => {
  const wishlist = await Wishlist.findOne({ supermarketId });

  if (!wishlist) {
    throw new Error('Wishlist not found');
  }

  wishlist.items = [];
  wishlist.updatedAt = new Date();
  await wishlist.save();

  return wishlist.populate('supermarketId', 'name email');
};

/**
 * Get wishlist count
 * @param {String} supermarketId - Supermarket ID
 * @returns {Number} Number of items in wishlist
 */
exports.getWishlistCount = async (supermarketId) => {
  const wishlist = await Wishlist.findOne({ supermarketId });

  if (!wishlist) {
    return 0;
  }

  return wishlist.items.length;
};

/**
 * Check if product is in wishlist
 * @param {String} supermarketId - Supermarket ID
 * @param {String} productId - Product ID to check
 * @returns {Boolean} True if product is in wishlist
 */
exports.isProductInWishlist = async (supermarketId, productId) => {
  const wishlist = await Wishlist.findOne({ supermarketId });

  if (!wishlist) {
    return false;
  }

  return wishlist.items.some(
    item => item.product.id.toString() === productId
  );
};
