const express = require('express');
const wishlistController = require('../controllers/wishlistController');
const auth = require('../middleware/auth');

const router = express.Router();

// All wishlist routes require authentication
router.use(auth);

router.post('/add', wishlistController.addToWishlist);
router.get('/', wishlistController.getWishlist);
router.post('/remove', wishlistController.removeFromWishlist);

module.exports = router;
