import mongoose from "mongoose";
import dotenv from "dotenv";

import Product from "./models/Product.js";
import products from "./data/luggageData.js";

dotenv.config();

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);

    console.log("MongoDB Connected");

    await Product.deleteMany();

    console.log("Old Products Removed");

    await Product.insertMany(products);

    console.log("Products Seeded Successfully");

    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

seedProducts();