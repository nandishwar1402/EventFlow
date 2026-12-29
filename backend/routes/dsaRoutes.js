
const express = require("express");
const router = express.Router();

const { getDSAAnalytics } = require("../controllers/dsaController");
const { protect } = require("../middleware/authMiddleware");

// Protected DSA analytics endpoint
router.get("/analytics", protect, getDSAAnalytics);

module.exports = router;
