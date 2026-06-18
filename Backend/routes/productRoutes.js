import express from "express";

import {
  getProducts,
  getProductBySlug,
  addProduct,
} from "../controllers/productController.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();
router.get("/", getProducts);

router.post("/", addProduct);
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
router.get("/:slug", getProductBySlug);

// GET PRODUCT BY SLUG
router.get("/hello", (req, res) => {
  res.json({
    message: "Product route working",
  });
});
router.get("/:slug", getProductBySlug);

export default router;