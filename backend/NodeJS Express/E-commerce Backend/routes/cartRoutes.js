const express = require('express');
const router = express.Router();
const { getCart, addToCart } = require('../controllers/cartController');
const { protect } = require('../middlewares/authMiddleware');

router.get('/', getCart);
router.post('/add', addToCart);

module.exports = router;