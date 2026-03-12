const express = require('express');
const router = express.Router();
const { createProducts, listProducts, getFarmerProducts, updateProduct, deleteProduct } = require('../controllers/productController');
const auth = require('../middleware/auth');

// Create product (farmers only - requires auth)
router.post('/', auth, createProducts);
router.post('/add', auth, createProducts);

// List all products (public)
router.get('/', listProducts);

// Get farmer's own products (farmers only - requires auth)
router.get('/my-products', auth, getFarmerProducts);

// Update product (farmers only - requires auth)
router.put('/:id', auth, updateProduct);

// Delete product (farmers only - requires auth)
router.delete('/:id', auth, deleteProduct);

module.exports = router;
