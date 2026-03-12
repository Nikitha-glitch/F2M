const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const authMiddleware = require('../middleware/auth');

// Get farmer analytics
router.get('/farmer', authMiddleware, analyticsController.getFarmerAnalytics);

// Get admin analytics  
router.get('/admin', authMiddleware, analyticsController.getAdminAnalytics);

// Get recent transactions
router.get('/transactions', authMiddleware, analyticsController.getRecentTransactions);

module.exports = router;
