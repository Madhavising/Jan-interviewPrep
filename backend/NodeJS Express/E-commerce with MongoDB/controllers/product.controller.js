const Product = require("../models/product.model");

const getProductDetails = async (req, res) => {
  const { category } = req.body;
  try {
    const product = await Product.find({ category }).populate(
      "purchasedBy",
      "name email phone username",
    );
    return res.status(200).json({
      success: true,
      message: "Product details fetched",
      product,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error!",
      error: error.message,
    });
  }
};

const createProduct = async (req, res) => {
  const { productName, price, offer, purchasedBy, category } = req.body;
  try {
    await Product.create({ productName, price, offer, purchasedBy, category });
    return res.status(201).json({
      success: true,
      message: "Product added successfully",
      product: productName,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error!",
      error: error.message,
    });
  }
};

module.exports = { createProduct, getProductDetails };
