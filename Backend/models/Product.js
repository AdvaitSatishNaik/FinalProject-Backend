import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: String,
    slug: String,
    category: String,
    collection: String,

    price: Number,
    originalPrice: Number,
    discount: Number,

    size: String,

    stock: {
      type: Boolean,
      default: true,
    },

    stockQuantity: {
      type: Number,
      default: 100,
    },

    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    color: String,
    material: String,
    weight: String,

    description: String,

    features: [String],

    specifications: {
      height: String,
      width: String,
      depth: String,
      volume: String,
      weight: String,
      material: String,
      warranty: String,
    },

    thumbnail: String,

    images: [String],
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model(
  "Product",
  productSchema
);

export default Product;