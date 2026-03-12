const Wishlist = require('../models/Wishlist');
const Product = require('../models/Products');

// Add to wishlist
exports.addToWishlist = async (req, res) => {
  try {
    const { supermarketId } = req.user;
    const { productId, farmerId } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    let wishlist = await Wishlist.findOne({ supermarketId });
    if (!wishlist) {
      wishlist = new Wishlist({ supermarketId, items: [] });
    }

    // Check if product already in wishlist
    const exists = wishlist.items.find(
      item => item.product.id.toString() === productId
    );

    if (exists) {
      return res.status(400).json({ message: 'Product already in wishlist' });
    }

    wishlist.items.push({
      product: {
        id: product._id,
        name: product.name,
        price: product.pricePerKg,
        category: product.category
      },
      farmerId
    });

    wishlist.updatedAt = new Date();
    await wishlist.save();

    res.status(200).json({ message: 'Added to wishlist', wishlist });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get wishlist
exports.getWishlist = async (req, res) => {
  try {
    const { supermarketId } = req.user;
    const wishlist = await Wishlist.findOne({ supermarketId });

    if (!wishlist) {
      return res.status(200).json({ wishlist: { items: [] } });
    }

    res.status(200).json({ wishlist });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Remove from wishlist
exports.removeFromWishlist = async (req, res) => {
  try {
    const { supermarketId } = req.user;
    const { productId } = req.body;

    const wishlist = await Wishlist.findOne({ supermarketId });
    if (!wishlist) {
      return res.status(404).json({ message: 'Wishlist not found' });
    }

    wishlist.items = wishlist.items.filter(
      item => item.product.id.toString() !== productId
    );

    wishlist.updatedAt = new Date();
    await wishlist.save();

    res.status(200).json({ message: 'Removed from wishlist', wishlist });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
