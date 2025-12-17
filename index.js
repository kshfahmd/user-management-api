const express = require("express");
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Import routes
const userRoutes = require("./routes/userRoutes");

// Use routes
app.use("/api/users", userRoutes);

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
