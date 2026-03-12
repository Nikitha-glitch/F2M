const express = require('express');
const orderController = require('../controllers/orderController');
const auth = require('../middleware/auth');

const router = express.Router();

// All order routes require authentication
router.use(auth);

router.post('/create', orderController.createOrder);
router.get('/', orderController.getUserOrders);
router.post('/update-status', orderController.updateOrderStatus);
router.post('/verify-payment', orderController.verifyPayment);

module.exports = router;
