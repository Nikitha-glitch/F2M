const Product = require('../models/Products');
const { User } = require('../models/User');

// Predefined allowed items per category
const ALLOWED_ITEMS = {
  'Vegetables': [
    'potato', 'tomato', 'onion', 'carrot', 'cabbage', 'cauliflower', 'spinach',
    'brinjal', 'cucumber', 'capsicum', 'beans', 'peas', 'pumpkin', 'radish',
    'beetroot', 'ladies finger', 'bottle gourd', 'bitter gourd', 'ridge gourd',
    'snake gourd', 'drumstick', 'garlic', 'ginger', 'chilli', 'lemon', 'broccoli',
    'mushroom'
  ],
  'Leafy Vegetables': [
    'spinach', 'coriander', 'mint', 'fenugreek', 'curry leaves', 'amaranthus',
    'spring onion', 'lettuce', 'kale', 'methi'
  ],
  'Fruits': [
    'apple', 'banana', 'orange', 'mango', 'grapes', 'papaya', 'watermelon',
    'muskmelon', 'pomegranate', 'guava', 'pineapple', 'sapota', 'sweet lime',
    'strawberry', 'kiwi', 'dragon fruit', 'custard apple', 'jackfruit', 'litchi',
    'coconut', 'fig', 'peach', 'plum', 'avocado'
  ],
  'Dairy Products': [
    'milk', 'curd', 'paneer', 'butter', 'ghee', 'cheese', 'buttermilk', 'cream',
    'yogurt', 'lassi', 'khoa', 'condensed milk'
  ]
};

exports.createProducts = async (req, res) => {
  try {
    const { name, category, quantity, pricePerKg, description } = req.body;

    // Validate required fields
    if (!name || !category || quantity === undefined || pricePerKg === undefined) {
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
        yourCategories: farmer.categories
      });
    }

    // Validate the product name is in the allowed list for the category
    const allowedItems = ALLOWED_ITEMS[category] || [];
    const normalizedName = name.trim().toLowerCase();
    const isAllowed = allowedItems.includes(normalizedName);

    if (!isAllowed) {
      const categoryLabel = category === 'Vegetables' ? 'vegetables' :
                            category === 'Fruits' ? 'fruits' :
                            category === 'Leafy Vegetables' ? 'leafy vegetables' :
                            category === 'Dairy Products' ? 'dairy products' :
                            'items in this category';
      return res.status(400).json({
        message: `Only ${categoryLabel} can be listed on Farm2Market.`,
        allowedItems: allowedItems
      });
    }

    // Validate quantity and price are valid numbers
    if (quantity <= 0 || pricePerKg < 0) {
      return res.status(400).json({
        message: 'Quantity must be greater than 0 and price must be non-negative'
      });
    }

    // Create product
    const product = await Product.create({
      farmerId: farmer._id,
      name: name.trim(),
      category,
      quantity,
      pricePerKg,
      description: description || ''
    });

    return res.status(201).json({
      message: 'Product created successfully',
      product
    });
  } catch (err) {
    console.error('Create product error:', err.message);
    console.error('Full error:', err);
    return res.status(500).json({ 
      message: 'Server error creating product',
      error: err.message 
    });
  }
};

exports.listProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate('farmerId', 'name contact categories')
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

    const products = await Product.find({ farmerId: req.user.id })
      .populate('farmerId', 'name contact categories')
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
    const { name, category, quantity, pricePerKg, description } = req.body;

    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Verify farmer ownership
    if (product.farmerId.toString() !== req.user.id) {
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

    // If name or category changed, validate the new name against allowed items
    const effectiveCategory = category || product.category;
    const effectiveName = name || product.name;
    if (name || category) {
      const allowedItems = ALLOWED_ITEMS[effectiveCategory] || [];
      if (!allowedItems.includes(effectiveName.trim().toLowerCase())) {
        const categoryLabel = effectiveCategory === 'Vegetables' ? 'vegetables' :
                              effectiveCategory === 'Fruits' ? 'fruits' :
                              effectiveCategory === 'Leafy Vegetables' ? 'leafy vegetables' :
                              effectiveCategory === 'Dairy Products' ? 'dairy products' : 'items in this category';
        return res.status(400).json({
          message: `Only ${categoryLabel} can be listed on Farm2Market.`
        });
      }
    }

    // Update only provided fields
    if (name) product.name = name.trim();
    if (category) product.category = category;
    if (quantity !== undefined) product.quantity = quantity;
    if (pricePerKg !== undefined) product.pricePerKg = pricePerKg;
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
    if (product.farmerId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'You can only delete your own products' });
    }

    await Product.findByIdAndDelete(id);

    return res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    console.error('Delete product error:', err);
    return res.status(500).json({ message: 'Server error deleting product' });
  }
};
