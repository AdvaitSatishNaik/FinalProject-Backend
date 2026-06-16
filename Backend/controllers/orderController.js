import Product from "../models/Product.js";
import Order from "../models/OrderNumber.js";

export const placeOrder = async (req, res) => {
  try {
    const { cartItems } = req.body;

    // Reduce stock
    for (const item of cartItems) {
      const product = await Product.findById(item._id);

      if (!product) {
        continue;
      }

      if (product.stockQuantity < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `${product.name} is out of stock`,
        });
      }

      product.stockQuantity -= item.quantity;

      await product.save();
    }

    // Calculate total
    const totalAmount = cartItems.reduce(
      (sum, item) =>
        sum + item.price * item.quantity,
      0
    );

    // Generate order number
    const orderNumber =
      "AT" +
      Date.now().toString().slice(-8);

    // Save order
    const order = await Order.create({
      orderNumber,

      products: cartItems.map((item) => ({
        productId: item._id,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      })),

      totalAmount,

      status: "Placed",
    });

    console.log(
      "ORDER CREATED:",
      order.orderNumber
    );

    res.status(200).json({
      success: true,
      orderNumber: order.orderNumber,
      orderId: order._id,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};