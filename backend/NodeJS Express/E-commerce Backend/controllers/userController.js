const User = require('../models/User');

exports.getUserDetails = async (req, res) => {
    const user = await User.findById(req.user).select('-password');
    res.json(user);
};