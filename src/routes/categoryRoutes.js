const express = require("express");
const router = express.Router();
const {
  createCategory,
  getCategories,
} = require("../controllers/categoryController");

router.post("/", createCategory);      // Create
router.get("/", getCategories);        // Get All

module.exports = router;