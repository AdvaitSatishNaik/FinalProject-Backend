import mongoose from "mongoose";
import dotenv from "dotenv";

import Product from "./models/Product.js";

dotenv.config();

const updateStocks = async () => {
  try {
    await mongoose.connect(
      process.env.MONGODB_URL
    );

    const result =
      await Product.updateMany(
        {},
        {
          $set: {
            stockQuantity: 100,
          },
        }
      );

    console.log(
      "Stock updated successfully"
    );

    console.log(result);

    process.exit(0);
  } catch (error) {
    console.error(
      "Error updating stock:",
      error
    );

    process.exit(1);
  }
};

updateStocks();