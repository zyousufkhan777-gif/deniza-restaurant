const FoodModel = require("../models/foodModel");

// =========================
// Get All Foods
// =========================
const getFoods = async (req, res) => {
  try {
    const foods = await FoodModel.find().sort({ createdAt: -1 });

    return res.json({
      success: true,
      foods,
    });
  } catch (error) {
    console.log("Get Foods Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================
// Get Food By ID
// =========================
const getFoodById = async (req, res) => {
  try {
    const { id } = req.params;

    const food = await FoodModel.findById(id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food Not Found!",
      });
    }

    return res.json({
      success: true,
      food,
    });
  } catch (error) {
    console.log("Get Food By ID Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================
// Filter Foods
// =========================
const filterFoods = async (req, res) => {
  try {
    const {
      price = "All",
      dietary = "All",
      sortBy = "Popular",
      category,
    } = req.query;

    let filter = {};

    // =========================
    // Price Filter
    // =========================
    if (price === "low") {
      filter.price = { $lt: 10 };
    } else if (price === "medium") {
      filter.price = {
        $gte: 10,
        $lte: 20,
      };
    } else if (price === "high") {
      filter.price = {
        $gt: 20,
      };
    }

    // =========================
    // Dietary Filter
    // =========================
    if (dietary && dietary !== "All") {
      filter.dietary = dietary;
    }

    // =========================
    // Category Filter
    // =========================
    if (category && category !== "All") {
      filter.category = category;
    }

    // =========================
    // Query
    // =========================
    let query = FoodModel.find(filter);

    // =========================
    // Sort
    // =========================
    if (sortBy === "PriceLow") {
      query = query.sort({ price: 1 });
    } else if (sortBy === "PriceHigh") {
      query = query.sort({ price: -1 });
    } else if (sortBy === "Rating") {
      query = query.sort({ rating: -1 });
    } else {
      // Popular / Default
      query = query.sort({ createdAt: -1 });
    }

    const foods = await query;

    return res.status(200).json({
      success: true,
      count: foods.length,
      foods,
    });
  } catch (error) {
    console.log("Filter Foods Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================
// Search Foods
// =========================
const searchFoods = async (req, res) => {
  try {
    const { search } = req.query;

    if (!search || !search.trim()) {
      return res.status(400).json({
        success: false,
        message: "Search query is required",
      });
    }

    const foods = await FoodModel.find({
      name: {
        $regex: search.trim(),
        $options: "i",
      },
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: foods.length,
      foods,
    });
  } catch (error) {
    console.log("Search Foods Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getFoods,
  getFoodById,
  filterFoods,
  searchFoods,
};
