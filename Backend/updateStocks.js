import mongoose from "mongoose";
import Product from "./models/Product.js";

await mongoose.connect("YOUR_MONGODB_URI");

await Product.updateMany(
  {},
  {
    $set: {
      stockQuantity: 100,
    },
  }
);

console.log("All products updated to stockQuantity = 100");

process.exit();