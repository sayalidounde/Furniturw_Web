const express = require("express");
const Product = require("../models/Product");
const router = express.Router();

// Get all products
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// Add new product
router.post("/", async (req, res) => {
  const { name, description, price, image } = req.body;
  const product = await Product.create({ name, description, price, image });
  res.json(product);
});

module.exports = router;
