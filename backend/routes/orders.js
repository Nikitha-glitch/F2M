const express = require('express');
const orderController = require('../controllers/orderController');
const auth = require('../middleware/auth');

const router = express.Router();

// All order routes require authentication
router.use(auth);

router.post('/create', orderController.createOrder);
router.get('/', orderController.getUserOrders);
router.get('/:id', orderController.getOrderById);
router.put('/:id/status', orderController.updateOrderStatus);
router.post('/verify-payment', orderController.verifyPayment);
router.post('/:id/cancel', orderController.cancelOrder);

module.exports = router;
