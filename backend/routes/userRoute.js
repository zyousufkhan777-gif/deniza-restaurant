const express = require("express");
const {
  registerUser,
  userLogin,
  profile,
  upadteProfile,
} = require("../controllers/userController");
const authUser = require("../middlewares/authUser");
const upload = require("../middlewares/multer");

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", userLogin);
userRouter.get("/profile", authUser, profile);


userRouter.post(
  "/update-profile",
  authUser,
  upload.single("image"),
  upadteProfile,
);

module.exports = userRouter;
