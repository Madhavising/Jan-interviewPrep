const Order = require('../models/Order');

exports.placeOrder = async (req, res) => {
    const { products, total } = req.body;
    const order = await Order.create({ userId: req.user, products, total });
    res.status(201).json(order);
};

exports.getOrders = async (req, res) => {
    const orders = await Order.find({ userId: req.user });
    res.json(orders);
};