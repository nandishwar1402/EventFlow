
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const fs = require("fs");
const path = require("path");

dotenv.config();

const connectDB = require("./config/db");

// ==================================
// INITIALIZE EXPRESS
// ==================================

const app = express();

// ==================================
// GLOBAL MIDDLEWARE
// ==================================

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==================================
// IMPORT EXISTING ROUTES
// ==================================

const userRoutes = require("./routes/userRoutes");
const eventRoutes = require("./routes/eventRoutes");
const registrationRoutes = require("./routes/registrationRoutes");
const dsaRoutes = require("./routes/dsaRoutes");

// ==================================
// OPTIONAL AUTHENTICATION ROUTE
// ==================================

const authRoutesPath = path.join(
  __dirname,
  "routes",
  "authRoutes.js"
);

let authRoutes = null;

if (fs.existsSync(authRoutesPath)) {
  authRoutes = require("./routes/authRoutes");
  console.log("Authentication routes loaded.");
} else {
  console.warn(
    "WARNING: authRoutes.js is missing. Authentication API is disabled."
  );
}

// ==================================
// HOME ROUTE
// ==================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    project: "EventFlow",
    message: "Welcome to EventFlow API",
    version: "1.0.0",
  });
});

// ==================================
// HEALTH CHECK
// ==================================

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "EventFlow server is running",
    authentication: authRoutes ? "Available" : "Not configured",
    dsaAnalytics: "Available",
  });
});

// ==================================
// AUTHENTICATION ROUTES
// ==================================

if (authRoutes) {
  app.use("/api/auth", authRoutes);
}

// ==================================
// USER ROUTES
// ==================================

app.use("/api/users", userRoutes);

// ==================================
// EVENT ROUTES
// ==================================

app.use("/api/events", eventRoutes);

// ==================================
// REGISTRATION ROUTES
// ==================================

app.use("/api/registrations", registrationRoutes);

// ==================================
// DSA ANALYTICS ROUTES
// ==================================

app.use("/api/dsa", dsaRoutes);

// ==================================
// API INFORMATION
// ==================================

app.get("/api", (req, res) => {
  res.status(200).json({
    success: true,
    message: "EventFlow API is available",

    availableRoutes: [
      ...(authRoutes
        ? [
            "POST /api/auth/register",
            "POST /api/auth/login",
          ]
        : []),

      "GET /api/users/profile",
      "PUT /api/users/profile",
      "PUT /api/users/change-password",

      "GET /api/events",
      "GET /api/events/:id",
      "POST /api/events",
      "PUT /api/events/:id",
      "DELETE /api/events/:id",

      "POST /api/registrations",
      "GET /api/registrations/my-registrations",
      "PATCH /api/registrations/:registrationId/cancel",

      "GET /api/dsa/analytics",
    ],
  });
});

// ==================================
// 404 HANDLER
// ==================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
    path: req.originalUrl,
  });
});

// ==================================
// GLOBAL ERROR HANDLER
// ==================================

app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// ==================================
// START SERVER
// ==================================

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    console.log("Starting EventFlow backend...");

    await connectDB();

    app.listen(PORT, () => {
      console.log("-----------------------------------");
      console.log("       EVENTFLOW BACKEND");
      console.log("-----------------------------------");

      console.log(`Server running on port ${PORT}`);
      console.log(`API URL: http://localhost:${PORT}`);
      console.log(`Health: http://localhost:${PORT}/api/health`);
      console.log(`Events: http://localhost:${PORT}/api/events`);
      console.log(`Users: http://localhost:${PORT}/api/users`);
      console.log(
        `Registrations: http://localhost:${PORT}/api/registrations`
      );
      console.log(
        `DSA Analytics: http://localhost:${PORT}/api/dsa/analytics`
      );

      console.log("-----------------------------------");
    });
  } catch (error) {
    console.error("Failed to start EventFlow:", error.message);
    process.exit(1);
  }
};

startServer();

module.exports = app;
