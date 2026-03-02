const express = require("express");
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Import routes
const userRoutes = require("./routes/authRoutes"); // make sure the path is correct
const categoryRoutes = require("./routes/categoryRoutes");

// Use routes
app.use("/users", userRoutes);
app.use("/api/categories", categoryRoutes);

module.exports = app;