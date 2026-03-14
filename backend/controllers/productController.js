/**
 * Product Controller
 * Handles HTTP requests for product management
 * Business logic delegated to ProductService
 */

const ProductService = require('../services/ProductService');
const { sendErrorResponse } = require('../utils/errorHandler');
const { HTTP_STATUS, SUCCESS_MESSAGES } = require('../constants');

/**
 * Create a new product
 * POST /api/products
 * Auth required: Farmer only
 */
exports.createProducts = async (req, res) => {
  try {
    const { id: farmerId } = req.user;
    const product = await ProductService.createProduct(farmerId, req.body);

    return res.status(HTTP_STATUS.CREATED).json({
      message: SUCCESS_MESSAGES.PRODUCT_CREATED,
      product
    });
  } catch (err) {
    console.error('Create product error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * List all products with pagination and filtering
 * GET /api/products
 * Auth required: No
 */
exports.listProducts = async (req, res) => {
  try {
    const { category, search, page = 1, limit = 20 } = req.query;
    const filters = { category, search };
    
    const result = await ProductService.getAllProducts(
      filters,
      parseInt(page),
      parseInt(limit)
    );

    return res.status(HTTP_STATUS.OK).json({
      data: result.products,
      pagination: result.pagination
    });
  } catch (err) {
    console.error('List products error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Get products by authenticated farmer
 * GET /api/products/my-products
 * Auth required: Farmer only
 */
exports.getFarmerProducts = async (req, res) => {
  try {
    const { id: farmerId } = req.user;
    const products = await ProductService.getFarmerProducts(farmerId);

    return res.status(HTTP_STATUS.OK).json({
      data: products,
      count: products.length
    });
  } catch (err) {
    console.error('Get farmer products error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Update a product
 * PUT /api/products/:id
 * Auth required: Farmer only (must own the product)
 */
exports.updateProduct = async (req, res) => {
  try {
    const { id: productId } = req.params;
    const { id: farmerId } = req.user;

    const updatedProduct = await ProductService.updateProduct(
      productId,
      farmerId,
      req.body
    );

    return res.status(HTTP_STATUS.OK).json({
      message: SUCCESS_MESSAGES.PRODUCT_UPDATED,
      product: updatedProduct
    });
  } catch (err) {
    console.error('Update product error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};

/**
 * Delete a product
 * DELETE /api/products/:id
 * Auth required: Farmer only (must own the product)
 */
exports.deleteProduct = async (req, res) => {
  try {
    const { id: productId } = req.params;
    const { id: farmerId } = req.user;

    await ProductService.deleteProduct(productId, farmerId);

    return res.status(HTTP_STATUS.OK).json({
      message: SUCCESS_MESSAGES.PRODUCT_DELETED
    });
  } catch (err) {
    console.error('Delete product error:', err.message);
    return sendErrorResponse(res, err, err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }
};
