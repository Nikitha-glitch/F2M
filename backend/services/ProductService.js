/**
 * Product Service
 * Handles all product-related business logic
 * Manages creation, retrieval, update, and deletion of products
 */

const Product = require('../models/Products');
const { User } = require('../models/User');
const { AppError } = require('../utils/errorHandler');
const { validateProduct } = require('../utils/validator');
const { ALLOWED_ITEMS_BY_CATEGORY, HTTP_STATUS, ERROR_MESSAGES, SUCCESS_MESSAGES } = require('../constants');

class ProductService {
  /**
   * Create a new product
   */
  static async createProduct(farmerId, productData) {
    // Validate farmer exists and is actually a farmer
    const farmer = await User.findById(farmerId);
    if (!farmer || farmer.role !== 'farmer') {
      throw new AppError('Only farmers can create products', HTTP_STATUS.FORBIDDEN);
    }

    // Validate product data
    const validated = validateProduct(productData);

    // Verify that category is in farmer's registered categories
    if (!farmer.categories.includes(validated.category)) {
      throw new AppError(
        `Category '${validated.category}' is not in your registered categories`,
        HTTP_STATUS.BAD_REQUEST
      );
    }

    // Verify product name is in allowed list
    const allowedItems = ALLOWED_ITEMS_BY_CATEGORY[validated.category] || [];
    const normalizedName = validated.name.trim().toLowerCase();
    const isAllowed = allowedItems.includes(normalizedName);

    if (!isAllowed) {
      throw new AppError(
        `Only ${validated.category.toLowerCase()} can be listed on Farm2Market`,
        HTTP_STATUS.BAD_REQUEST
      );
    }

    // Create product
    const product = await Product.create({
      farmerId,
      ...validated
    });

    return product;
  }

  /**
   * Get all products with pagination and filtering
   */
  static async getAllProducts(filters = {}, page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    
    let query = {};
    
    if (filters.category) {
      query.category = filters.category;
    }
    
    if (filters.search) {
      query.name = { $regex: filters.search, $options: 'i' };
    }
    
    if (filters.farmerId) {
      query.farmerId = filters.farmerId;
    }

    const products = await Product.find(query)
      .populate('farmerId', 'name contact categories address')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments(query);

    return {
      products,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }

  /**
   * Get product by ID
   */
  static async getProductById(productId) {
    const product = await Product.findById(productId)
      .populate('farmerId', 'name contact categories address');
    
    if (!product) {
      throw new AppError(ERROR_MESSAGES.PRODUCT_NOT_FOUND, HTTP_STATUS.NOT_FOUND);
    }

    return product;
  }

  /**
   * Get products by farmer
   */
  static async getFarmerProducts(farmerId) {
    const products = await Product.find({ farmerId })
      .sort({ createdAt: -1 });

    return products;
  }

  /**
   * Get products by category
   */
  static async getProductsByCategory(category) {
    const products = await Product.find({ category })
      .populate('farmerId', 'name contact categories')
      .sort({ createdAt: -1 });

    return products;
  }

  /**
   * Search products
   */
  static async searchProducts(query, category = null) {
    let filter = {
      name: { $regex: query, $options: 'i' }
    };

    if (category) {
      filter.category = category;
    }

    const products = await Product.find(filter)
      .populate('farmerId', 'name contact')
      .limit(50);

    return products;
  }

  /**
   * Update product
   */
  static async updateProduct(productId, farmerId, updateData) {
    // Verify product exists
    const product = await Product.findById(productId);
    if (!product) {
      throw new AppError(ERROR_MESSAGES.PRODUCT_NOT_FOUND, HTTP_STATUS.NOT_FOUND);
    }

    // Verify ownership
    if (product.farmerId.toString() !== farmerId) {
      throw new AppError('You can only update your own products', HTTP_STATUS.FORBIDDEN);
    }

    // Validate update data
    const validated = validateProduct({ ...product.toObject(), ...updateData });

    // Verify category is in farmer's registered categories
    const farmer = await User.findById(farmerId);
    if (!farmer.categories.includes(validated.category)) {
      throw new AppError('Category not in your registered categories', HTTP_STATUS.BAD_REQUEST);
    }

    // Update product
    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      {
        ...validated,
        updatedAt: new Date()
      },
      { new: true }
    );

    return updatedProduct;
  }

  /**
   * Delete product
   */
  static async deleteProduct(productId, farmerId) {
    // Verify product exists
    const product = await Product.findById(productId);
    if (!product) {
      throw new AppError(ERROR_MESSAGES.PRODUCT_NOT_FOUND, HTTP_STATUS.NOT_FOUND);
    }

    // Verify ownership
    if (product.farmerId.toString() !== farmerId) {
      throw new AppError('You can only delete your own products', HTTP_STATUS.FORBIDDEN);
    }

    // Delete product
    await Product.findByIdAndDelete(productId);

    return { message: 'Product deleted successfully' };
  }

  /**
   * Get allowed items for a category
   */
  static getAllowedItems(category) {
    return ALLOWED_ITEMS_BY_CATEGORY[category] || [];
  }
}

module.exports = ProductService;
