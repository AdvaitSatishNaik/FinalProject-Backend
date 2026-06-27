import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import sellerRoutes from "./routes/sellerRoutes.js";
import adminUserRoutes from "./routes/adminUserRoutes.js";
import adminSellerRoutes from "./routes/adminSellerRoutes.js";
import path from "path";

dotenv.config();
const app = express();
app.use(express.json());


app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://final-project-frontend-1eb2lu681-advaitnaik23-6943s-projects.vercel.app",
    ],
    credentials: true,
  })
);

app.use("/api/products", productRoutes);

app.use("/api/orders", orderRoutes);

  app.use(
    "/api/admin/users",
    adminUserRoutes
  );
  app.use(
    "/api/admin/sellers",
    adminSellerRoutes
  );

app.get("/", (req, res) => {
  res.send("Backend Working");
});

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/seller", sellerRoutes);
app.use(
  "/uploads",
  express.static("uploads")
);
mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => {
    console.log("MongoDB Connected");

    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });
