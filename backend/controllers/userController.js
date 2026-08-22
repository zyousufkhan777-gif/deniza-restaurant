const validator = require("validator");
const userModel = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const UserModel = require("../models/userModel");
const { cloudinary } = require("../config/cloudinary");

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check required fields
    if (!name || !email || !password) {
      return res.json({
        success: false,
        message: "Missing Details",
      });
    }

    // Validate email
    if (!validator.isEmail(email)) {
      return res.json({
        success: false,
        message: "Please enter a valid email!",
      });
    }

    // Validate password
    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    // Check existing user
    const userExists = await userModel.findOne({ email });

    if (userExists) {
      return res.json({
        success: false,
        message: "User already exists",
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const newUser = await userModel.create({
      name,
      email,
      password: hashedPassword,
    });

    // Create JWT
    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET);

    return res.json({
      success: true,
      message: "User registered successfully",
      token,
    });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// user Login
const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.json({
        success: false,
        message: "Missing Details",
      });
    }

    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.json({
        success: false,
        message: "User does not exist",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    return res.json({
      success: true,
      token,
      message: "Login successful",
    });
  } catch (error) {
    console.log(error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

//API get Profile
const profile = async (req, res) => {
  try {
    const userId = req.userId;

    const userData = await userModel.findById(userId).select("-password");

    res.json({ success: true, userData });
  } catch (error) {
    console.log(error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// Update Profile
const upadteProfile = async (req, res) => {
  try {
    const userId = req.userId;

    const { name, phone, address } = req.body;
    const imageFile = req.file;

    if (!name || !phone || !address) {
      return res.json({
        success: false,
        message: "Missing Details",
      });
    }

    const updateData = {
      name,
      phone,
      address,
    };

    // Upload image if selected
    if (imageFile) {
      const imageUpload = await cloudinary.uploader.upload(imageFile.path, {
        resource_type: "image",
      });

      updateData.profileImage = imageUpload.secure_url;
    }

    await userModel.findByIdAndUpdate(userId, updateData, { new: true });

    return res.json({
      success: true,
      message: "Profile Updated Successfully",
    });
  } catch (error) {
    console.log("Update Profile Error:", error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  registerUser,
  userLogin,
  profile,
  upadteProfile,
};
