const express = require('express');
const router = express.Router();
const { getUserDetails } = require('../controllers/userController');
const { protect } = require('../middlewares/authMiddleware');

router.get('/', protect, getUserDetails);

module.exports = router;