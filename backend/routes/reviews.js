const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const authMiddleware = require('../middleware/auth');

// Add review
router.post('/add', authMiddleware, reviewController.addReview);

// Get farmer reviews
router.get('/farmer/:farmerId', reviewController.getFarmerReviews);

// Get all reviews
router.get('/all', reviewController.getAllReviews);

module.exports = router;
