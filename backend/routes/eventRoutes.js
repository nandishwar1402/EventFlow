
const express = require("express");

const router = express.Router();

const {
  createEvent,
  getAllEvents,
  getMyEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} = require("../controllers/eventController");

const { protect } = require("../middleware/authMiddleware");

// CREATE EVENT - Login required
router.post("/", protect, createEvent);

// GET ALL PUBLIC EVENTS
router.get("/", getAllEvents);

// GET ONLY LOGGED-IN USER'S EVENTS - Login required
// Keep this before /:id
router.get("/my-events", protect, getMyEvents);

// GET SINGLE EVENT
router.get("/:id", getEventById);

// UPDATE OWN EVENT - Login required
router.put("/:id", protect, updateEvent);

// DELETE OWN EVENT - Login required
router.delete("/:id", protect, deleteEvent);

module.exports = router;
  