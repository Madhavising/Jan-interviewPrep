const Cart = require('../models/Cart');

exports.getCart = async (req, res) => {
    const cart = await Cart.findOne({ userId: req.user }).populate('products.productId');
    res.json(cart);
};

exports.addToCart = async (req, res) => {
    const { productId, quantity } = req.body;
    let cart = await Cart.findOne({ userId: req.user });

    if (!cart) {
        cart = await Cart.create({ userId: req.user, products: [{ productId, quantity }] });
    } else {
        const itemIndex = cart.products.findIndex(p => p.productId.toString() === productId);
        if (itemIndex > -1) {
            cart.products[itemIndex].quantity += quantity;
        } else {
            cart.products.push({ productId, quantity });
        }
        await cart.save();
    }

    res.json(cart);
};