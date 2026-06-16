import Product from "../models/Product.js";
import Order from "../models/OrderNumber.js";

export const getDashboard =
  async (req, res) => {
    try {

      const products =
        await Product.countDocuments();

      const orders =
        await Order.countDocuments();

      const allOrders =
        await Order.find();

      const revenue =
        allOrders.reduce(
          (sum, order) =>
            sum +
            order.totalAmount,
          0
        );

      res.json({
        success: true,
        stats: {
          products,
          orders,
          revenue,
        },
      });
    } catch (error) {
      console.log(error);

      res.status(500).json({
        success: false,
      });
    }
  };