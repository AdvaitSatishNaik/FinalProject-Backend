import Product from "../models/Product.js";

export const placeOrder = async (
  req,
  res
) => {
  try {
    const { cartItems } = req.body;

    for (const item of cartItems) {
      const product =
        await Product.findById(item._id);

      if (!product) {
        continue;
      }

      if (
        product.stockQuantity <
        item.quantity
      ) {
        return res.status(400).json({
          success: false,
          message: `${product.name} is out of stock`,
        });
      }

      product.stockQuantity -=
        item.quantity;

      await product.save();
    }

    res.status(200).json({
      success: true,
      message:
        "Order placed successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};