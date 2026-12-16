const express = require("express");
const dotenv = require("dotenv");
const dbConnect = require("./db/dbConnection");
const userRoutes = require("./routes/user.routes");
const productRoutes = require("./routes/product.routes");
const authRoutes = require("./routes/auth.routes");

const app = express();
dotenv.config();
const port = process.env.PORT || 3000;

app.use(express.json());

app.use("/api", userRoutes);
app.use("/api", productRoutes);
app.use("/api", authRoutes);
app.get("/", (req, res) => {
  res.send("API is working....");
});

const startServer = async () => {
  try {
    await dbConnect();
    app.listen(port, () => {
      console.log(`Server started at port ${port}`);
    });
  } catch (error) {
    console.log(`Something went wrong ${error.message}`);
  }
};

startServer();
// app.listen(port, async () => {
//   try {
//     await dbConnect();
//     console.log(`Server started at port: ${port}`);
//   } catch (error) {
//     console.log(`Something went wrong! Error: ${error.message}`);
//   }
// });
