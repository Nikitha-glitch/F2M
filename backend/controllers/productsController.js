const Product = require('../models/Products');

// Add product (Farmer)
exports.addProduct = async (req, res) => {
  try {
    const { farmerId } = req.user;
    const { category, name, quantity, pricePerKg } = req.body;

    if (!category || !name || !quantity || !pricePerKg) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const validCategories = ['Vegetables', 'Fruits', 'Leafy Vegetables', 'Dairy Products'];
    if (!validCategories.includes(category)) {
      return res.status(400).json({ message: 'Invalid category' });
    }

    const product = new Product({
      farmerId,
      category,
      name,
      quantity,
      pricePerKg,
      unit: 'kg'
    });

    await product.save();
    res.status(201).json({ message: 'Product added successfully', product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all products by farmer
exports.getProductsByFarmer = async (req, res) => {
  try {
    const { farmerId } = req.user;
    const products = await Product.find({ farmerId });

    res.status(200).json({ products });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all products by category
exports.getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params;

    const validCategories = ['Vegetables', 'Fruits', 'Leafy Vegetables', 'Dairy Products'];
    if (!validCategories.includes(category)) {
      return res.status(400).json({ message: 'Invalid category' });
    }

    const products = await Product.find({ category });
    res.status(200).json({ products });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Search products
exports.searchProducts = async (req, res) => {
  try {
    const { query, category } = req.query;

    let filter = {};
    if (category) {
      filter.category = category;
    }
    if (query) {
      filter.name = { $regex: query, $options: 'i' };
    }

    const products = await Product.find(filter);
    res.status(200).json({ products });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update product
exports.updateProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const { quantity, pricePerKg } = req.body;

    const product = await Product.findByIdAndUpdate(
      productId,
      { quantity, pricePerKg, updatedAt: new Date() },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json({ message: 'Product updated', product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete product
exports.deleteProduct = async (req, res) => {
  try {
    const { productId } = req.params;

    const product = await Product.findByIdAndDelete(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
