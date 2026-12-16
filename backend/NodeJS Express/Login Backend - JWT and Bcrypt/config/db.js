const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect("mongodb://localhost:27017/Benkiva");
    console.log("MongoDB Database connected");
  } catch (error) {
    console.log("Something went wrong", error);
    throw error;
  }
}

module.exports = connectDB;
