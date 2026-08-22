const express = require("express");
const {
  LoginAdmin,
  dashboard,
  createFood,
  allFoods,
  updateFood,
  deleteFood,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  getAllUsers,
  getUserById,
  getAllContacts,
  getContactById,
  deleteContact,
} = require("../controllers/adminController");
const authAdmin = require("../middlewares/authAdmin");
const upload = require("../middlewares/multer");

const adminRouter = express.Router();

adminRouter.post("/login", LoginAdmin);
adminRouter.get("/dashboard", authAdmin, dashboard);

// Food Section Admin
adminRouter.post("/createFood", authAdmin, upload.single("image"), createFood);
adminRouter.get("/all-foods", authAdmin, allFoods);
adminRouter.post("/foods/:id", authAdmin, upload.single("image"), updateFood);
adminRouter.post("/delete-food/:id", authAdmin, deleteFood);

// Order Section Admin
adminRouter.get("/orders", authAdmin, getAllOrders);
adminRouter.get("/orders/:id", authAdmin, getOrderById);
adminRouter.post("/orders/:id/status", authAdmin, updateOrderStatus);

// Users Section
adminRouter.get("/users", authAdmin, getAllUsers);
adminRouter.get("/users/:id", authAdmin, getUserById);

// contact Section
adminRouter.get("/contacts", authAdmin, getAllContacts);
adminRouter.get("/contacts/:id", authAdmin, getContactById);
adminRouter.post("/contacts/:id", authAdmin, deleteContact);

module.exports = adminRouter;
