const express = require("express");
const router = express.Router();
const {
  createProduct,
  getProductDetails,
} = require("../controllers/product.controller");
const authMiddleware = require("../middlewares/authMiddleware");

router.post("/product", authMiddleware, createProduct);
router.get("/product/:category", getProductDetails);

module.exports = router;
