const User = require("../models/user.model");

const deleteAllUsers = async (req, res) => {
  try {
    await User.deleteMany({});
    return res.status(200).json({
      success: true,
      message: "All users deleted",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error here!",
      error: error.message,
    });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().lean();
    return res.status(200).json({
      success: true,
      message: "Users fetched",
      users,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error here!",
      error: error.message,
    });
  }
};

const deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await User.findByIdAndDelete(id);
    return res.status(200).json({
      success: true,
      message: "Deleted User",
      user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error!",
      error: error.message,
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { phone } = req.body;
    const user = await User.findByIdAndUpdate(id, { phone }, { new: true });
    return res.status(200).json({
      success: true,
      message: "User updated successfully",
      user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error!",
      error: error.message,
    });
  }
};

const replaceUser = async (req, res) => {
  const id = req.params.id;
  const { name, email, phone, username } = req.body;
  try {
    const user = { name, email, phone, username };
    await User.findOneAndReplace({ _id: id }, user);
    return res.status(200).json({
      success: true,
      message: "User updated",
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error!",
      error: error.message,
    });
  }
};

const getUserDetails = async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findById(id);
    return res.status(200).json({
      success: true,
      message: "User fetched successfully",
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error!",
      error: error.message,
    });
  }
};

const registerUser = async (req, res) => {
  const { name, email, phone, username, pass } = req.body;

  if (!name || !email || !phone || !username || !pass) {
    return res.status(400).json({
      success: false,
      message: "Provide all required fields",
    });
  }
  try {
    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }
    const password = await bcrypt.hash(pass, 10);
    const user = new User({
      name,
      email,
      phone,
      username,
      password,
    });

    const createdUser = await user.save();

    return res.status(201).json({
      success: true,
      message: "User created successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error!",
      error: error.message,
    });
  }
};

module.exports = {
  registerUser,
  getUserDetails,
  replaceUser,
  updateUser,
  deleteUser,
  deleteAllUsers,
  getAllUsers,
};
