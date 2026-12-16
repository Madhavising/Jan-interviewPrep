const dotenv = require("dotenv");
dotenv.config();

const connectDB = require("./config/db");
const express = require("express");
const userRoutes = require("./routes/userRoutes");
const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());

app.use("/api", userRoutes);

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log("Server started at PORT:", PORT);
    });
  } catch (error) {
    console.error("DB connection failed:", error.message);
    process.exit(1);
  }
};

startServer();
