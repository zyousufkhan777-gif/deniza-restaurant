const AdminModel = require("../models/adminModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const UserModel = require("../models/userModel");
const OrderModel = require("../models/orderModel");
const FoodModel = require("../models/foodModel");
const ContactModel = require("../models/contactModel");
const { cloudinary } = require("../config/cloudinary");

const LoginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.json({
        success: false,
        message: "Missing Details!",
      });
    }

    const admin = await AdminModel.findOne({ email });

    if (!admin) {
      return res.json({
        success: false,
        message: "Admin Not Found!",
      });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    return res.json({
      success: true,
      message: "Admin Login Successfully!",
      token,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// API DASBOARD
const dashboard = async (req, res) => {
  try {
    const users = await UserModel.countDocuments();

    const orders = await OrderModel.countDocuments();

    const foods = await FoodModel.countDocuments();

    const contacts = await ContactModel.countDocuments();

    const revenue = await OrderModel.aggregate([
      {
        $match: {
          status: "delivered",
        },
      },
      {
        $group: {
          _id: null,
          total: {
            $sum: "$totalAmount",
          },
        },
      },
    ]);

    const totalRevenue = revenue[0]?.total || 0;

    return res.json({
      success: true,
      data: {
        users,
        foods,
        orders,
        contacts,
        revenue: totalRevenue,
      },
    });
  } catch (error) {
    console.log(error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// API CreateFood
const createFood = async (req, res) => {
  try {
    const { name, description, price, category } = req.body;

    if (!name || !description || !price || !category || !req.file) {
      return res.json({
        success: false,
        message: "Missing Details!",
      });
    }

    console.log(!name || !description || !price || !category || !req.file);

    const uploadImage = await cloudinary.uploader.upload(req.file.path, {
      resource_type: "image",
    });

    const imageUrl = uploadImage.secure_url;

    const newFood = await FoodModel.create({
      name,
      description,
      price,
      category,
      image: imageUrl,
    });

    return res.json({
      success: true,
      message: "Food Created Successfully!",
      food: newFood,
    });
  } catch (error) {
    console.log(error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// get ALL Foods
const allFoods = async (req, res) => {
  try {
    const foods = await FoodModel.find();

    return res.json({
      success: true,
      foods,
    });
  } catch (error) {
    console.log(error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

//Update Food

const updateFood = async (req, res) => {
  try {
    const { id } = req.params;

    const { name, description, price, category } = req.body;

    const image = req.file;

    if (!name || !description || !price || !category) {
      return res.json({
        success: false,
        message: "Missing Details!",
      });
    }

    const food = await FoodModel.findById(id);

    if (!food) {
      return res.json({
        success: false,
        message: "Food Not Found!",
      });
    }

    const foodData = {
      name,
      description,
      price,
      category,
    };

    if (image) {
      const uploadImage = await cloudinary.uploader.upload(image.path, {
        resource_type: "image",
      });

      const imageUrl = uploadImage.secure_url;

      foodData.image = imageUrl;
    }

    const updatedFood = await FoodModel.findByIdAndUpdate(id, foodData, {
      new: true,
    });

    return res.json({
      success: true,
      message: "Food Updated Successfully!",
      food: updatedFood,
    });
  } catch (error) {
    console.log(error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Food API

const deleteFood = async (req, res) => {
  try {
    const { id } = req.params;

    const food = await FoodModel.findById(id);

    if (!food) {
      return res.json({
        success: false,
        message: "Food Not Found!",
      });
    }

    await FoodModel.findByIdAndDelete(id);

    return res.json({
      success: true,
      message: "Food Deleted Successfully!",
    });
  } catch (error) {
    console.log(error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Orders
const getAllOrders = async (req, res) => {
  try {
    const orders = await OrderModel.find()
      .populate("user", "name email")
      .populate("items.food", "name price image")
      .sort({ createdAt: -1 });

    return res.json({
      success: true,
      orders,
    });
  } catch (error) {
    console.log(error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// get One Order
const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await OrderModel.findById(id)
      .populate("user", "name email phone")
      .populate("items.food", "name price image");

    if (!order) {
      return res.json({
        success: false,
        message: "Order Not Found!",
      });
    }

    return res.json({
      success: true,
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

// Update Status
const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = [
      "pending",
      "confirmed",
      "preparing",
      "out-for-delivery",
      "delivered",
      "cancelled",
    ];

    // Check status
    if (!status || !validStatuses.includes(status)) {
      return res.json({
        success: false,
        message: "Invalid Order Status!",
      });
    }

    // Find order
    const order = await OrderModel.findById(id);

    if (!order) {
      return res.json({
        success: false,
        message: "Order Not Found!",
      });
    }

    // Update status
    order.status = status;

    await order.save();

    return res.json({
      success: true,
      message: "Order Status Updated Successfully!",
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

// get all Users
const getAllUsers = async (req, res) => {
  try {
    const users = await UserModel.find()
      .select("-password")
      .sort({ createdAt: -1 });

    return res.json({
      success: true,
      users,
    });
  } catch (error) {
    console.log(error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// one User API
const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await UserModel.findById(id).select("-password");

    if (!user) {
      return res.json({
        success: false,
        message: "User Not Found!",
      });
    }

    return res.json({
      success: true,
      user,
    });
  } catch (error) {
    console.log(error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// get All contact
const getAllContacts = async (req, res) => {
  try {
    const contacts = await ContactModel.find().sort({ createdAt: -1 });

    return res.json({
      success: true,
      contacts,
    });
  } catch (error) {
    console.log(error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// get one Contacts
const getContactById = async (req, res) => {
  try {
    const { id } = req.params;

    const contact = await ContactModel.findById(id);

    if (!contact) {
      return res.json({
        success: false,
        message: "Contact Not Found!",
      });
    }

    return res.json({
      success: true,
      contact,
    });
  } catch (error) {
    console.log(error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Contact
const deleteContact = async (req, res) => {
  try {
    const { id } = req.params;

    const contact = await ContactModel.findById(id);

    if (!contact) {
      return res.json({
        success: false,
        message: "Contact Not Found!",
      });
    }

    await ContactModel.findByIdAndDelete(id);

    return res.json({
      success: true,
      message: "Contact Deleted Successfully!",
    });
  } catch (error) {
    console.log(error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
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
};
