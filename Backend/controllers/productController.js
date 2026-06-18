import Product from "../models/Product.js";

// GET ALL PRODUCTS

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();

    const updatedProducts = products.map(
      (product) => ({
        ...product.toObject(),

        thumbnail: product.thumbnail
          ? `http://localhost:5001${product.thumbnail}`
          : "",

        images:
          product.images?.map(
            (image) =>
              `http://localhost:5001${image}`
          ) || [],
      })
    );

    res.status(200).json(updatedProducts);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// GET PRODUCT BY SLUG

export const getProductBySlug = async (
  req,
  res
) => {
  try {
    const product = await Product.findOne({
      slug: req.params.slug,
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    const updatedProduct = {
      ...product.toObject(),

      thumbnail: product.thumbnail
        ? `http://localhost:5001${product.thumbnail}`
        : "",

      images:
        product.images?.map(
          (image) =>
            `http://localhost:5001${image}`
        ) || [],
    };

    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const addProduct = async (
  req,
  res
) => {
  try {
    const images = [];

    if (req.files.image1)
      images.push(
        `/uploads/${req.files.image1[0].filename}`
      );

    if (req.files.image2)
      images.push(
        `/uploads/${req.files.image2[0].filename}`
      );

    if (req.files.image3)
      images.push(
        `/uploads/${req.files.image3[0].filename}`
      );

    if (req.files.image4)
      images.push(
        `/uploads/${req.files.image4[0].filename}`
      );

    const product = await Product.create({
      name: req.body.name,

      slug: req.body.name
        .toLowerCase()
        .replace(/\s+/g, "-"),

      category: req.body.category,

      collection: req.body.collection,

      price: Number(req.body.price),

      originalPrice: Number(
        req.body.originalPrice
      ),

      discount: Math.round(
        ((req.body.originalPrice -
          req.body.price) /
          req.body.originalPrice) *
          100
      ),

      size: req.body.size,

      color: req.body.color,

      material: req.body.material,

      stockQuantity: Number(
        req.body.stockQuantity
      ),

      description:
        req.body.description,

      sellerId: req.body.sellerId,

      thumbnail: req.files.thumbnail
        ? `/uploads/${req.files.thumbnail[0].filename}`
        : "",

      images,
    });

    res.status(201).json({
      success: true,
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

