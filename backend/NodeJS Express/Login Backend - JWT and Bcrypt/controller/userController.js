/**
 * Import User model (MongoDB collection)
 * Used to interact with users table
 */
const User = require("../model/user.model");

/**
 * bcrypt:
 * - Hash passwords before saving
 * - Compare hashed password during login
 */
const bcrypt = require("bcrypt");

/**
 * jsonwebtoken:
 * - Used to generate JWT token after login
 * - Token proves user is authenticated
 */
const jwt = require("jsonwebtoken");

/**
 * JWT Secret key
 * ⚠️ Should be stored in .env in production
 */
const JWT_SECRET = process.env.JWT_SECRET;

/***********************************************************
 * USER REGISTRATION
 ***********************************************************/
const UserRegister = async (req, res) => {
  console.log("Register route is working");

  /**
   * req.body contains data sent from frontend
   * Example:
   * {
   *   name,
   *   email,
   *   password,
   *   phone,
   *   company
   * }
   */
  const body = req.body;

  /**
   * Step 1: Validate required fields
   * If missing → return 400 Bad Request
   */
  if (!body.name || !body.email || !body.password) {
    return res.status(400).send({
      status: true,
      message: "Please provide required fields",
    });
  }

  /**
   * Step 2: Check if user already exists
   * Prevent duplicate email registration
   */
  const existingUser = await User.findOne({ email: body.email });
  if (existingUser) {
    return res.status(400).send({
      status: false,
      message: "Email already registered",
    });
  }

  try {
    /**
     * Step 3: Hash password using bcrypt
     * - saltRounds = 10 (recommended)
     * - Password is never stored in plain text
     */
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(body.password, saltRounds);

    /**
     * Step 4: Prepare user object for DB
     * Replace plain password with hashed password
     */
    let temp = {
      name: body.name,
      email: body.email,
      password: hashedPassword,
      phone: body.phone,
      company: body.company,
    };

    /**
     * Step 5: Save user to MongoDB
     */
    await User.create(temp);

    /**
     * Step 6: Send success response
     * ⚠️ NOTE: Password should not be returned in real apps
     */
    res.status(200).send({
      status: true,
      message: "User created successfully",
      data: temp,
    });
  } catch (error) {
    /**
     * Handle server or DB errors
     */
    res.status(500).send({
      error: error.message,
      status: false,
      message: "Something went wrong",
    });
  }
};

/***********************************************************
 * USER LOGIN
 ***********************************************************/
const UserLogin = async (req, res) => {
  console.log("Login route is working");
  console.log("API getting hit");

  const body = req.body;

  /**
   * Step 1: Validate input
   */
  if (!body.email || !body.password) {
    return res.status(400).send({
      status: true,
      message: "Please provide required fields",
    });
  }

  try {
    /**
     * Step 2: Find user by email
     */
    const user = await User.findOne({ email: body.email });

    /**
     * If user not found → 404
     */
    if (!user) {
      return res.status(404).send({
        status: false,
        message: "User not found",
      });
    }

    /**
     * Step 3: Compare passwords
     * bcrypt.compare(plainPassword, hashedPassword)
     */
    const isMatch = await bcrypt.compare(body.password, user.password);

    /**
     * If password does not match → 401 Unauthorized
     */
    if (!isMatch) {
      return res.status(401).send({
        status: false,
        message: "Invalid credentials",
      });
    }

    /**
     * Step 4: Generate JWT token
     * Payload contains user info
     * Token expires in 1 hour
     */
    const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, {
      expiresIn: "1h",
    });

    /**
     * Step 5: Send login success response
     * ⚠️ Security Note:
     * Never return password (even hashed) in production
     */
    res.status(200).send({
      status: true,
      token,
      message: "Login successful",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        password: user.password, // ❌ remove in production
        phone: user.phone,
        company: user.company,
      },
    });
  } catch (error) {
    /**
     * Handle unexpected server errors
     */
    res.status(500).send({
      status: false,
      message: "Something went wrong",
      error: error.message,
    });
  }
};

/***********************************************************
 * GET USER DETAILS
 ***********************************************************/
const getUserDetails = async (req, res) => {
  /**
   * Get user id from URL params
   * Example: /api/user/:id
   */
  let { id } = req.params;

  try {
    /**
     * Find user by MongoDB _id
     */
    let user = await User.findOne({ _id: id });

    /**
     * Send user data
     * ⚠️ Password should be excluded
     */
    return res.status(200).send({
      status: true,
      data: user,
    });
  } catch (error) {
    console.log("register error", error.message);

    return res.status(500).send({
      status: false,
      message: "Something went wrong.",
    });
  }
};

/***********************************************************
 * EXPORT CONTROLLERS
 **********************************************************/
module.exports = {
  UserRegister,
  UserLogin,
  getUserDetails,
};
