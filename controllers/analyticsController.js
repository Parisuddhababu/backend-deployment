const Order = require("../models/Order");
const Customer = require('../models/Customer');

exports.getTotalRevenue = async (req, res) => {
  try {
 
    const revenue = await Order.aggregate([
      {
        $match: { status: "completed" }
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$price" }
        }
      }
    ]);

    res.json(revenue);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getOrdersPerCustomer = async (req, res) => {
  try {

    const result = await Order.aggregate([
      {
        $group: {
          _id: "$customer",
          totalOrders: { $sum: 1 }
        }
      }
    ]);
 
    res.json(result);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getTopCustomers = async (req, res) => {
  try {

    const result = await Order.aggregate([
      {
        $match: { status: "completed" }
      },
      {
        $group: {
          _id: "$customer",
          totalSpent: { $sum: "$price" }
        }
      },
      {
        $project: {
          customer: "$_id",
          totalSpent: 1,
          _id: 0
        }
      },
      {
        $sort: { totalSpent: -1 }
      },
      {
        $limit: 5
      }
    ]);

    res.json(result);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getCustomerSpending = async (req, res, next) => {
  try {

    const result = await Customer.aggregate([

      {
        $lookup: {
          from: "orders",
          localField: "_id",
          foreignField: "customer",
          as: "orders"
        }
      },

      {
        $unwind: "$orders"
      },

      {
        $group: {
          _id: "$_id",
          name: { $first: "$name" },

          totalOrders: { $sum: 1 },

          totalSpent: {
            $sum: {
              $multiply: ["$orders.price", "$orders.quantity"]
            }
          }
        }
      },

      {
        $project: {
          _id: 0,
          name: 1,
          totalOrders: 1,
          totalSpent: 1
        }
      }

    ]);

    res.json(result);

  } catch (error) {
    next(error);
  }
};
