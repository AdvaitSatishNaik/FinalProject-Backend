import mongoose from "mongoose";
import dotenv from "dotenv";

import Product from "./models/Product.js";
import luggageData from "./data/luggageData.js";
import backpackData from "./data/backpackData.js";

dotenv.config();

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);

    console.log("MongoDB Connected");

    await Product.deleteMany({});

    console.log("Old Products Removed");

    await Product.insertMany([
      ...luggageData,
      ...backpackData,
    ]);

    console.log("Products Seeded Successfully");

    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

seedProducts();