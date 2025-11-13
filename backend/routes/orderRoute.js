const express = require("express");
const Order = require("../models/Order");

const router = express.Router();

// ✅ Create a new order
router.post("/", async (req, res) => {
  console.log("📦 Incoming Order Data:", req.body); // 👀 log request body
  try {
    const newOrder = new Order(req.body);
    const savedOrder = await newOrder.save();
    console.log("✅ Order saved successfully:", savedOrder);
    res.status(201).json(savedOrder);
  } catch (error) {
    console.error("❌ Order save error:", error.message);
    res.status(500).json({ message: "Error placing order", error: error.message });
  }
});

// ✅ Get all orders
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching orders", error });
  }
});

module.exports = router;
