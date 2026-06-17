import express from "express";
import { placeOrder } from "../controllers/orderNumberController.js";
import Product from "../models/Product.js";

const router = express.Router();

router.post("/place-order", placeOrder);

/* ==========================
   MY ORDERS
========================== */

router.get("/my-orders", async (req, res) => {
  try {
    const orders = await Product.find({
      stockQuantity: { $lt: 100 },
    });

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

export default router;