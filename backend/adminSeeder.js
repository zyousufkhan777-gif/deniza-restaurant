require("dotenv").config();

const connectDB = require("./config/mongodb");
const AdminModel = require("./models/adminModel");
const bcrypt = require("bcrypt");

const createAdmin = async () => {
  try {
    await connectDB();

    const exists = await AdminModel.findOne({
      email: "admin@gmail.com",
    });

    if (exists) {
      console.log("Admin already exists");
      return process.exit(0);
    }

    const hashedPassword = await bcrypt.hash("123456", 10);

    const admin = await AdminModel.create({
      name: "Admin",
      email: "admin@gmail.com",
      password: hashedPassword,
    });

    console.log("Admin created successfully");
    console.log(admin);

    process.exit(0);
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

createAdmin();
