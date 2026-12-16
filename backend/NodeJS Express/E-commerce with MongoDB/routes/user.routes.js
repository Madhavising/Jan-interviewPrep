const express = require("express");
const {
  getUserDetails,
  replaceUser,
  updateUser,
  deleteUser,
  getAllUsers,
  deleteAllUsers,
} = require("../controllers/user.controller");

const router = express.Router();

router.get("/user/:id", getUserDetails);
router.put("/user/:id", replaceUser);
router.patch("/user/:id", updateUser);
router.delete("/user/:id", deleteUser);

router.get("/users", getAllUsers);
router.delete("/users", deleteAllUsers);

module.exports = router;
