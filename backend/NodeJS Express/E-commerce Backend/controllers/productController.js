const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
    const products = await Product.find();
    res.json(products);
};

exports.addProduct = async (req, res) => {
    const { name, price, description, stock } = req.body;
    const product = await Product.create({ name, price, description, stock });
    res.status(201).json(product);
};