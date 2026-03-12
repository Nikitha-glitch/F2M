const Cart = require('../models/Cart');
const Product = require('../models/Products');

// Add item to cart
exports.addToCart = async (req, res) => {
  try {
    const { supermarketId } = req.user;
    const { productId, farmerId, quantity, pricePerKg } = req.body;

    if (!productId || !quantity || !pricePerKg) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Get product details
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Find or create cart
    let cart = await Cart.findOne({ supermarketId });
    if (!cart) {
      cart = new Cart({ supermarketId, items: [] });
    }

    // Check if product already in cart
    const existingItem = cart.items.find(
      item => item.product.id.toString() === productId && item.farmerId.toString() === farmerId
    );

    if (existingItem) {
      // Update quantity
      existingItem.quantity += quantity;
    } else {
      // Add new item
      cart.items.push({
        product: {
          id: product._id,
          name: product.name,
          price: product.pricePerKg,
          category: product.category
        },
        farmerId,
        quantity,
        pricePerKg
      });
    }

    // Calculate total
    cart.totalPrice = cart.items.reduce((sum, item) => sum + (item.quantity * item.pricePerKg), 0);
    cart.updatedAt = new Date();

    await cart.save();
    res.status(200).json({ message: 'Item added to cart', cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get cart
exports.getCart = async (req, res) => {
  try {
    const { supermarketId } = req.user;
    const cart = await Cart.findOne({ supermarketId });

    if (!cart) {
      return res.status(200).json({ cart: { items: [], totalPrice: 0 } });
    }

    res.status(200).json({ cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update cart item quantity
exports.updateCartItem = async (req, res) => {
  try {
    const { supermarketId } = req.user;
    const { productId, farmerId, quantity } = req.body;

    const cart = await Cart.findOne({ supermarketId });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const item = cart.items.find(
      i => i.product.id.toString() === productId && i.farmerId.toString() === farmerId
    );

    if (!item) {
      return res.status(404).json({ message: 'Item not in cart' });
    }

    if (quantity <= 0) {
      // Remove item
      cart.items = cart.items.filter(
        i => !(i.product.id.toString() === productId && i.farmerId.toString() === farmerId)
      );
    } else {
      item.quantity = quantity;
    }

    cart.totalPrice = cart.items.reduce((sum, i) => sum + (i.quantity * i.pricePerKg), 0);
    cart.updatedAt = new Date();

    await cart.save();
    res.status(200).json({ message: 'Cart updated', cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Remove item from cart
exports.removeFromCart = async (req, res) => {
  try {
    const { supermarketId } = req.user;
    const { productId, farmerId } = req.body;

    const cart = await Cart.findOne({ supermarketId });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items = cart.items.filter(
      item => !(item.product.id.toString() === productId && item.farmerId.toString() === farmerId)
    );

    cart.totalPrice = cart.items.reduce((sum, item) => sum + (item.quantity * item.pricePerKg), 0);
    cart.updatedAt = new Date();

    await cart.save();
    res.status(200).json({ message: 'Item removed from cart', cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Clear cart
exports.clearCart = async (req, res) => {
  try {
    const { supermarketId } = req.user;
    const cart = await Cart.findOne({ supermarketId });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items = [];
    cart.totalPrice = 0;
    cart.updatedAt = new Date();

    await cart.save();
    res.status(200).json({ message: 'Cart cleared', cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
