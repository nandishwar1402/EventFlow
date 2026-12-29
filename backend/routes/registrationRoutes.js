
const express = require("express");
const router = express.Router();

const {
  createRegistration,
  getMyRegistrations,
  cancelRegistration,
} = require("../controllers/registrationController");

const { protect } = require("../middleware/authMiddleware");

// Register for an event
router.post("/", protect, createRegistration);

// Get logged-in user's bookings
router.get("/my-registrations", protect, getMyRegistrations);

// Cancel a booking
router.patch("/:registrationId/cancel", protect, cancelRegistration);

module.exports = router;
