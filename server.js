require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/db");

const app = express();

// Connect Database
connectDB();

// Middlewares
app.use(cors());
app.use(express.json()); // ✅ MUST be before routes
app.use(express.urlencoded({ extended: true })); // ✅ Extra safety

// Routes
app.use("/api/auth", require("./src/routes/authRoutes"));

// Test Route
app.get("/", (req, res) => {
  res.send("Camera Rental Backend ✅");
});

// Global Error Handler (optional but good)
app.use((err, req, res, next) => {
  res.status(500).json({
    success: false,
    message: err.message,
  });
});

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});