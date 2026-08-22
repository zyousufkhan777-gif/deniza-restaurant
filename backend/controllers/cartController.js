const CartModel = require("../models/cartModel");
const FoodModel = require("../models/foodModel");

// =====================================================
// ADD TO CART
// =====================================================
const addToCart = async (req, res) => {
  try {
    const userId = req.userId;
    const { foodId, quantity = 1 } = req.body;

    if (!foodId) {
      return res.json({
        success: false,
        message: "Food ID is required",
      });
    }

    if (quantity < 1) {
      return res.json({
        success: false,
        message: "Quantity must be at least 1",
      });
    }

    // Check food
    const food = await FoodModel.findById(foodId);

    if (!food) {
      return res.json({
        success: false,
        message: "Food not found",
      });
    }

    // Find user's cart
    let cart = await CartModel.findOne({ userId });

    // If cart doesn't exist
    if (!cart) {
      cart = new CartModel({
        userId,
        items: [
          {
            foodId,
            quantity,
          },
        ],
      });

      await cart.save();

      return res.json({
        success: true,
        message: "Food added to cart",
        cart,
      });
    }

    // Check if food already exists
    const itemIndex = cart.items.findIndex(
      (item) => item.foodId.toString() === foodId.toString(),
    );

    if (itemIndex !== -1) {
      // Increase quantity
      cart.items[itemIndex].quantity += quantity;
    } else {
      // Add new food
      cart.items.push({
        foodId,
        quantity,
      });
    }

    await cart.save();

    return res.json({
      success: true,
      message: "Food added to cart",
      cart,
    });
  } catch (error) {
    console.log("Add To Cart Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// =====================================================
// GET CART
// =====================================================
const getCart = async (req, res) => {
  try {
    const userId = req.userId;

    const cart = await CartModel.findOne({ userId }).populate("items.foodId");

    // No cart
    if (!cart) {
      return res.json({
        success: true,
        message: "Cart is empty",
        cart: {
          userId,
          items: [],
        },
      });
    }

    return res.json({
      success: true,
      cart,
    });
  } catch (error) {
    console.log("Get Cart Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// =====================================================
// UPDATE CART
// =====================================================
const updateCart = async (req, res) => {
  try {
    const userId = req.userId;
    const { foodId, quantity } = req.body;

    if (!foodId || quantity === undefined) {
      return res.json({
        success: false,
        message: "Food ID and quantity are required",
      });
    }

    if (quantity < 1) {
      return res.json({
        success: false,
        message: "Quantity must be at least 1",
      });
    }

    const cart = await CartModel.findOne({ userId });

    if (!cart) {
      return res.json({
        success: false,
        message: "Cart not found",
      });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.foodId.toString() === foodId.toString(),
    );

    if (itemIndex === -1) {
      return res.json({
        success: false,
        message: "Food not found in cart",
      });
    }

    cart.items[itemIndex].quantity = quantity;

    await cart.save();

    const updatedCart = await CartModel.findOne({
      userId,
    }).populate("items.foodId");

    return res.json({
      success: true,
      message: "Cart updated successfully",
      cart: updatedCart,
    });
  } catch (error) {
    console.log("Update Cart Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// =====================================================
// REMOVE FROM CART
// =====================================================
const removeFromCart = async (req, res) => {
  try {
    const userId = req.userId;
    const { foodId } = req.body;

    if (!foodId) {
      return res.json({
        success: false,
        message: "Food ID is required",
      });
    }

    const cart = await CartModel.findOne({ userId });

    if (!cart) {
      return res.json({
        success: false,
        message: "Cart not found",
      });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.foodId.toString() === foodId.toString(),
    );

    if (itemIndex === -1) {
      return res.json({
        success: false,
        message: "Food not found in cart",
      });
    }

    cart.items.splice(itemIndex, 1);

    await cart.save();

    const updatedCart = await CartModel.findOne({
      userId,
    }).populate("items.foodId");

    return res.json({
      success: true,
      message: "Food removed from cart",
      cart: updatedCart,
    });
  } catch (error) {
    console.log("Remove From Cart Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// =====================================================
// CLEAR CART
// =====================================================
const clearCart = async (req, res) => {
  try {
    const userId = req.userId;

    const cart = await CartModel.findOne({ userId });

    if (!cart) {
      return res.json({
        success: false,
        message: "Cart not found",
      });
    }

    cart.items = [];

    await cart.save();

    return res.json({
      success: true,
      message: "Cart cleared successfully",
      cart,
    });
  } catch (error) {
    console.log("Clear Cart Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

module.exports = {
  addToCart,
  getCart,
  updateCart,
  removeFromCart,
  clearCart,
};
