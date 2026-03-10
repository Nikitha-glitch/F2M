const express = require('express');
const router = express.Router();
const { signup, login, getCategories } = require('../controllers/authController');

router.post('/signup', signup);
router.post('/login', login);
router.get('/categories', getCategories);

module.exports = router;
