const express = require("express");

const {
  createOrder,
  myOrders,
  cancelOrder,
} = require("../controllers/orderController");

const authUser = require("../middlewares/authUser");

const orderRouter = express.Router();

// Create Order
orderRouter.post("/create", authUser, createOrder);

// My Orders
orderRouter.get("/my-orders", authUser, myOrders);

// Cancel Order
orderRouter.put("/:id/cancel", authUser, cancelOrder);

module.exports = orderRouter;
