import express from "express";

import {
  getProducts,
  getProductBySlug,
  addProduct,
} from "../controllers/productController.js";

import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

// GET ALL PRODUCTS

router.get("/", getProducts);

// ADD PRODUCT

router.post(
  "/",
  upload.fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
  ]),
  addProduct
);

// TEST ROUTE

router.get("/hello", (req, res) => {
  res.json({
    message: "Product route working",
  });
});

// PRODUCT DETAILS

router.get("/:slug", getProductBySlug);

export default router;