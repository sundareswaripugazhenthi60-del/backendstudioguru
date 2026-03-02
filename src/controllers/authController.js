const User = require("../models/User");
const jwt = require("jsonwebtoken");
const ApiResponse = require("../utils/ApiResponse");

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

exports.register = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return ApiResponse.error(res, 400, "Email and password required");
    }

    const exists = await User.findOne({ email });
    if (exists) {
      return ApiResponse.error(res, 409, "Email already exists");
    }

    const user = await User.create({ email, password });

    return ApiResponse.success(res, 201, "User registered", {
      id: user._id,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    return ApiResponse.error(res, 500, error.message);
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return ApiResponse.error(res, 400, "Email and password required");
    }

    const user = await User.findOne({ email });
    if (!user) {
      return ApiResponse.error(res, 404, "User not found");
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return ApiResponse.error(res, 401, "Invalid credentials");
    }

    return ApiResponse.success(res, 200, "Login successful", {
      id: user._id,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    return ApiResponse.error(res, 500, error.message);
  }
};

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    return ApiResponse.success(res, 200, "Users fetched successfully", users);
  } catch (error) {
    return ApiResponse.error(res, 500, error.message);
  }
};