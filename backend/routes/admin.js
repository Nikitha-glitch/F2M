const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middleware/auth');

// Get all users (farmers and supermarkets)
router.get('/users', authMiddleware, adminController.getAllUsers);

// Get all orders
router.get('/orders', authMiddleware, adminController.getAllOrders);

// Update order status
router.put('/orders/:id', authMiddleware, adminController.updateOrderStatus);

// Suspend user
router.post('/users/suspend', authMiddleware, adminController.suspendUser);

// Platform statistics
router.get('/stats', authMiddleware, adminController.getPlatformStats);

// Dashboard data
router.get('/dashboard', authMiddleware, adminController.getDashboardData);

module.exports = router;
