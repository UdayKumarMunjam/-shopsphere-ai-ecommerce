import Product from "../models/Product.js";
import User from "../models/User.js";
import Order from "../models/Order.js";

export const getDashboard =
  async (req, res) => {
    const products =
      await Product.countDocuments();

    const users =
      await User.countDocuments();

    const orders =
      await Order.countDocuments();

    const revenue =
      await Order.aggregate([
        {
          $group: {
            _id: null,
            total: {
              $sum:
                "$totalAmount",
            },
          },
        },
      ]);

    res.json({
      products,
      users,
      orders,
      revenue:
        revenue[0]?.total || 0,
    });
  };