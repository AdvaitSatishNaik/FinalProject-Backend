
import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

const assignSeller = async () => {
  try {
    await mongoose.connect(
      process.env.MONGODB_URL
    );

    await Product.updateMany(
      {},
      {
        sellerId:
          "6a314fd146ad02b817790224",
      }
    );

    console.log(
      "All products assigned to Seller"
    );

    process.exit();
  } catch (error) {
    console.log(error);
  }
};

assignSeller();