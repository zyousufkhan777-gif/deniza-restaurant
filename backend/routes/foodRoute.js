const express = require("express");
const {
  getFoods,
  getFoodById,
  filterFoods,
  searchFoods,
} = require("../controllers/foodController");

const foodRouter = express.Router();

foodRouter.get("/get-allFoods", getFoods);
foodRouter.get("/filter", filterFoods);
foodRouter.get("/search", searchFoods);
foodRouter.get("/:id", getFoodById);

module.exports = foodRouter;
