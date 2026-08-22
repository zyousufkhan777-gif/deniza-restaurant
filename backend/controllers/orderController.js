const OrderModel = require("../models/orderModel");
const FoodModel = require("../models/foodModel");

// Craete Orders API
const createOrder = async (req, res) => {
  try {
    const userId = req.userId;

    const { items, paymentMethod, deliveryAddress } = req.body;

    // 1. Check required details
    if (!items || items.length === 0 || !paymentMethod || !deliveryAddress) {
      return res.json({
        success: false,
        message: "Missing Details!",
      });
    }

    // 2. Check delivery address
    const { street, city, state, zipCode } = deliveryAddress;

    if (!street || !city || !state || !zipCode) {
      return res.json({
        success: false,
        message: "Complete Delivery Address!",
      });
    }

    // 3. Check payment method
    if (!["cash", "card", "online"].includes(paymentMethod)) {
      return res.json({
        success: false,
        message: "Invalid Payment Method!",
      });
    }

    // 4. Create order items
    const orderItems = [];

    // 5. Total amount
    let totalAmount = 0;

    // 6. Loop through items
    for (const item of items) {
      const food = await FoodModel.findById(item.food);

      // 7. Check food
      if (!food) {
        return res.json({
          success: false,
          message: `Food not found: ${item.food}`,
        });
      }

      // 8. Check quantity
      if (!item.quantity || item.quantity < 1) {
        return res.json({
          success: false,
          message: "Invalid Quantity!",
        });
      }

      // 9. Calculate subtotal
      const subtotal = food.price * item.quantity;

      // 10. Add order item
      orderItems.push({
        food: food._id,
        quantity: item.quantity,
        price: food.price,
      });

      // 11. Add to total
      totalAmount += subtotal;
    }

    // 12. Create Order
    const order = await OrderModel.create({
      user: userId,
      items: orderItems,
      totalAmount,
      paymentMethod,
      deliveryAddress: {
        street,
        city,
        state,
        zipCode,
      },
    });

    // 13. Response
    return res.json({
      success: true,
      message: "Order Created Successfully!",
      order,
    });
  } catch (error) {
    console.log(error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// My-Orders API
const myOrders = async (req, res) => {
  try {
    const userId = req.userId;

    const userOrders = await OrderModel.find({ user: userId });

    return res.json({
      success: true,
      userOrders,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Cancel Order
const cancelOrder = async (req, res) => {
  try {
    const userId = req.userId;
    const { id } = req.params;

    const order = await OrderModel.findOne({
      _id: id,
      user: userId,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (order.status !== "pending") {
      return res.status(400).json({
        success: false,
        message: "Order cannot be cancelled",
      });
    }

    order.status = "cancelled";

    await order.save();

    return res.json({
      success: true,
      message: "Order cancelled successfully",
      order,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createOrder,
  myOrders,
  cancelOrder,
};
