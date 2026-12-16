const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
const User = require("../models/user.model");
dotenv.config();

const loginUser = async (req, res) => {
  const { email, pass } = req.body;
  try {
    const user = await User.findOne({ email });
    console.log(user);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    const isPassword = await bcrypt.compare(pass, user.password);
    if (!isPassword) {
      return res.status(400).json({
        success: false,
        message: "Wrong password",
      });
    }
    const secret = process.env.JWT_SECRET_KEY;
    const token = jwt.sign({ id: user._id, email: user.email }, secret, {
      expiresIn: "1d",
    });
    return res.status(200).json({
      success: true,
      message: "User logged in successfully",
      token,
      user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error here!",
      error: error.message,
    });
  }
};

module.exports = { loginUser };
