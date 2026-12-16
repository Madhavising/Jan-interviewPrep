const express = require("express")
const router = express.Router()
const {UserRegister, UserLogin, getUserDetails} = require ("../controller/userController")
const authenticateToken = require("../middleware/auth")

router.get("/", async (req, res) => {res.status(200).send({status:true, message:"API is working"})} )
router.post("/register", UserRegister)
router.post("/login", UserLogin)
router.get("/getUserDetails/:id", authenticateToken, getUserDetails);

module.exports = router