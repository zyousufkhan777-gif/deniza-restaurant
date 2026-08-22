const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/mongodb");
const { connectCloudinary } = require("./config/cloudinary");
const userRouter = require("./routes/userRoute");
const foodRouter = require("./routes/foodRoute");
const orderRouter = require("./routes/orderRoute");
const adminRouter = require("./routes/adminRoute");
const contactRouter = require("./routes/contactRoute");
const cartRouter = require("./routes/cartRoute");

const app = express();

// Connect Database
connectDB();
connectCloudinary()

// Middlewares
app.use(cors());
app.use(express.json());


//API Routes 
app.use('/api/user' , userRouter)
app.use('/api/food' , foodRouter)
app.use('/api/order' , orderRouter)
app.use('/api/admin' , adminRouter)
app.use('/api/contact', contactRouter)
app.use('/api/cart' , cartRouter)


// Test Route
app.get("/", (req, res) => {
res.json("Dineza API Working...")
});

// Port
const PORT = process.env.PORT || 5000;

// Start Server
app.listen(PORT, () => {
  console.log(`Server Started on Port ${PORT}`);
});

module.exports = app;
