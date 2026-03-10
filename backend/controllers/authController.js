const { User, VALID_CATEGORIES } = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.signup = async (req, res) => {
  try {
    const { name, contact, password, role, categories, upi, address, pincode, landmark } = req.body;
    
    // Validate required fields
    if (!name || !contact || !password) {
      return res.status(400).json({ message: 'Name, contact, and password are required' });
    }

    // For farmers, validate categories
    if (role === 'farmer') {
      if (!categories || !Array.isArray(categories) || categories.length === 0) {
        return res.status(400).json({ 
          message: 'Farmers must select at least one category',
          validCategories: VALID_CATEGORIES
        });
      }

      // Validate all selected categories are valid
      const invalidCategories = categories.filter(cat => !VALID_CATEGORIES.includes(cat));
      if (invalidCategories.length > 0) {
        return res.status(400).json({ 
          message: `Invalid categories: ${invalidCategories.join(', ')}`,
          validCategories: VALID_CATEGORIES
        });
      }
    }

    // Check if user already exists
    const exists = await User.findOne({ contact });
    if (exists) return res.status(400).json({ message: 'User already exists' });

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    const userData = {
      name,
      contact,
      password: hash,
      role,
      upi,
      address,
      pincode,
      landmark
    };

    // Add categories only for farmers
    if (role === 'farmer') {
      userData.categories = categories;
    }

    const user = await User.create(userData);

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '7d' }
    );

    return res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        contact: user.contact,
        role: user.role,
        categories: user.categories || []
      }
    });
  } catch (err) {
    console.error('Signup error:', err);
    return res.status(500).json({ message: 'Server error during signup' });
  }
};

exports.login = async (req, res) => {
  try {
    const { contact, password } = req.body;
    if (!contact || !password) {
      return res.status(400).json({ message: 'Contact and password are required' });
    }

    const user = await User.findOne({ contact });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '7d' }
    );

    return res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        contact: user.contact,
        role: user.role,
        categories: user.categories || []
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ message: 'Server error during login' });
  }
};

// Helper endpoint to get valid categories
exports.getCategories = async (req, res) => {
  try {
    return res.json({ categories: VALID_CATEGORIES });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};
