const express = require("express");

const {
  addToCart,
  getCart,
  updateCart,
  removeFromCart,
  clearCart,
} = require("../controllers/cartController");

const authUser = require("../middlewares/authUser");

const cartRouter = express.Router();

cartRouter.post("/add", authUser, addToCart);

cartRouter.get("/", authUser, getCart);

cartRouter.put("/update", authUser, updateCart);

cartRouter.delete("/remove", authUser, removeFromCart);

cartRouter.delete("/clear", authUser, clearCart);

module.exports = cartRouter;
