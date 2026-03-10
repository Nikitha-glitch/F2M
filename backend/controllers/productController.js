const Product = require('../models/Product');
const { User } = require('../models/User');

exports.createProducts = async (req, res) => {
  try {
    const { name, category, qty, price, description } = req.body;

    // Validate required fields
    if (!name || !category || qty === undefined || price === undefined) {
      return res.status(400).json({
        message: 'Product name, category, quantity, and price are required'
      });
    }

    // Get farmer from auth middleware
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const farmer = await User.findById(req.user.id);
    if (!farmer || farmer.role !== 'farmer') {
      return res.status(403).json({ message: 'Only farmers can create products' });
    }

    // Validate that category is in farmer's registered categories
    if (!farmer.categories.includes(category)) {
      return res.status(400).json({
        message: `Category '${category}' is not in your registered categories`,
        yourCategories: farmer.categories,
        message2: 'You can only add products from categories you registered during signup'
      });
    }

    // Validate quantity and price are valid numbers
    if (qty <= 0 || price < 0) {
      return res.status(400).json({
        message: 'Quantity must be greater than 0 and price must be non-negative'
      });
    }

    // Create product
    const product = await Product.create({
      name,
      category,
      qty,
      price,
      description: description || '',
      farmer: farmer._id,
      farmerName: farmer.name,
      farmerContact: farmer.contact
    });

    return res.status(201).json({
      message: 'Product created successfully',
      product
    });
  } catch (err) {
    console.error('Create product error:', err);
    return res.status(500).json({ message: 'Server error creating product' });
  }
};

exports.listProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate('farmer', 'name contact address categories')
      .sort({ createdAt: -1 });

    return res.json({ products });
  } catch (err) {
    console.error('List products error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.getFarmerProducts = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const products = await Product.find({ farmer: req.user.id })
      .populate('farmer', 'name contact categories')
      .sort({ createdAt: -1 });

    return res.json({ products });
  } catch (err) {
    console.error('Get farmer products error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, qty, price, description } = req.body;

    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Verify farmer ownership
    if (product.farmer.toString() !== req.user.id) {
      return res.status(403).json({ message: 'You can only update your own products' });
    }

    const farmer = await User.findById(req.user.id);

    // If category is being changed, validate it
    if (category && !farmer.categories.includes(category)) {
      return res.status(400).json({
        message: `Category '${category}' is not in your registered categories`,
        yourCategories: farmer.categories
      });
    }

    // Update only provided fields
    if (name) product.name = name;
    if (category) product.category = category;
    if (qty !== undefined) product.qty = qty;
    if (price !== undefined) product.price = price;
    if (description !== undefined) product.description = description;

    await product.save();

    return res.json({
      message: 'Product updated successfully',
      product
    });
  } catch (err) {
    console.error('Update product error:', err);
    return res.status(500).json({ message: 'Server error updating product' });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Verify farmer ownership
    if (product.farmer.toString() !== req.user.id) {
      return res.status(403).json({ message: 'You can only delete your own products' });
    }

    await Product.findByIdAndDelete(id);

    return res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    console.error('Delete product error:', err);
    return res.status(500).json({ message: 'Server error deleting product' });
  }
};
