
const crypto = require("crypto");

const Registration = require("../models/Registration");
const Event = require("../models/Event");

// ==================================
// CREATE EVENT REGISTRATION
// ==================================

const createRegistration = async (req, res) => {
  let reservedEventId = null;
  let reservedQuantity = 0;

  try {
    const { eventId, ticketType, quantity } = req.body;

    if (!eventId || !quantity) {
      return res.status(400).json({
        success: false,
        message: "Event ID and ticket quantity are required",
      });
    }

    const allowedTicketTypes = ["Standard", "Premium", "VIP"];

    if (ticketType && !allowedTicketTypes.includes(ticketType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket type",
      });
    }

    const ticketQuantity = Number(quantity);

    if (
      !Number.isInteger(ticketQuantity) ||
      ticketQuantity < 1 ||
      ticketQuantity > 10
    ) {
      return res.status(400).json({
        success: false,
        message: "Ticket quantity must be between 1 and 10",
      });
    }

    // Check whether the event exists
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    if (event.status !== "Upcoming") {
      return res.status(400).json({
        success: false,
        message: "This event is not accepting registrations",
      });
    }

    // Prevent duplicate bookings
    const existingRegistration = await Registration.findOne({
      user: req.user._id,
      event: eventId,
      ticketType: ticketType || "Standard",
    });

    if (existingRegistration) {
      return res.status(409).json({
        success: false,
        message: "You already have a booking for this ticket type",
      });
    }

    // Reserve available capacity atomically
    const updatedEvent = await Event.findOneAndUpdate(
      {
        _id: eventId,
        status: "Upcoming",
        $expr: {
          $lte: [
            { $add: ["$attendees", ticketQuantity] },
            "$capacity",
          ],
        },
      },
      {
        $inc: {
          attendees: ticketQuantity,
        },
      },
      {
        new: true,
      }
    );

    if (!updatedEvent) {
      return res.status(400).json({
        success: false,
        message: "Not enough tickets available",
      });
    }

    reservedEventId = eventId;
    reservedQuantity = ticketQuantity;

    // Calculate amount using the event's stored price
    const totalAmount = event.price * ticketQuantity;

    const registration = await Registration.create({
      user: req.user._id,
      event: eventId,
      ticketType: ticketType || "Standard",
      quantity: ticketQuantity,
      totalAmount,
      bookingStatus: "Confirmed",
      bookingReference: `EF-${crypto.randomUUID()}`,
    });

    // Reservation successfully stored
    reservedEventId = null;
    reservedQuantity = 0;

    return res.status(201).json({
      success: true,
      message: "Event registration successful",
      registration,
    });

  } catch (error) {
    // Restore event capacity if booking creation failed
    if (reservedEventId && reservedQuantity > 0) {
      await Event.findByIdAndUpdate(reservedEventId, {
        $inc: {
          attendees: -reservedQuantity,
        },
      }).catch((rollbackError) => {
        console.error("Capacity rollback failed:", rollbackError.message);
      });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A booking already exists for this event and ticket type",
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message || "Registration failed",
    });
  }
};

// ==================================
// GET MY REGISTRATIONS
// ==================================

const getMyRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({
      user: req.user._id,
    })
      .populate("event", "title date time location image")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: registrations.length,
      registrations,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to retrieve registrations",
    });
  }
};

// ==================================
// CANCEL REGISTRATION
// ==================================

const cancelRegistration = async (req, res) => {
  try {
    const { registrationId } = req.params;

    const registration = await Registration.findOneAndUpdate(
      {
        _id: registrationId,
        user: req.user._id,
        bookingStatus: "Confirmed",
      },
      {
        $set: {
          bookingStatus: "Cancelled",
        },
      },
      {
        new: true,
      }
    );

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Active registration not found",
      });
    }

    // Return the reserved seats to the event
    await Event.findByIdAndUpdate(registration.event, {
      $inc: {
        attendees: -registration.quantity,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Registration cancelled successfully",
      registration,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Cancellation failed",
    });
  }
};

module.exports = {
  createRegistration,
  getMyRegistrations,
  cancelRegistration,
};
