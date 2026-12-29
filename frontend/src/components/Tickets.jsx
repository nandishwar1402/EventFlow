
import React, { useEffect, useMemo, useState } from "react";
import {
  Ticket,
  CalendarDays,
  MapPin,
  CheckCircle2,
  Clock3,
  CreditCard,
  ArrowRight,
  XCircle,
  Sparkles,
} from "lucide-react";

import api from "../services/api";
import "./Tickets.css";

const ticketTypes = [
  {
    name: "Standard",
    price: 499,
    description: "General event access",
    features: ["Event entry", "Standard seating"],
  },
  {
    name: "Premium",
    price: 999,
    description: "Priority experience",
    features: ["Priority entry", "Premium seating"],
  },
  {
    name: "VIP",
    price: 1999,
    description: "Exclusive VIP access",
    features: ["VIP entry", "Exclusive access"],
  },
];

function Tickets({ events = [] }) {
  const [selectedEvent, setSelectedEvent] = useState("");
  const [ticketType, setTicketType] = useState("Standard");
  const [quantity, setQuantity] = useState(1);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingBookings, setLoadingBookings] = useState(true);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const selected = events.find(
    (event) => (event._id || event.id) === selectedEvent
  );

  const selectedTicket = ticketTypes.find(
    (ticket) => ticket.name === ticketType
  );

  const total = selectedTicket
    ? selectedTicket.price * quantity
    : 0;

  const availableEvents = useMemo(
    () =>
      events.filter(
        (event) =>
          event.status !== "Cancelled" &&
          event.status !== "Completed"
      ),
    [events]
  );

  const loadRegistrations = async () => {
    if (!localStorage.getItem("eventflow-token")) {
      setLoadingBookings(false);
      return;
    }

    try {
      const response = await api.getMyRegistrations();

      const data =
        response.registrations ||
        response.data ||
        response;

      setRegistrations(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Registration loading failed:", error.message);
    } finally {
      setLoadingBookings(false);
    }
  };

  useEffect(() => {
    loadRegistrations();
  }, []);

  const showMessage = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);
  };

  const handleBooking = async () => {
    setMessage("");

    if (!localStorage.getItem("eventflow-token")) {
      showMessage("Please log in before booking a ticket.", "error");
      return;
    }

    if (!selectedEvent) {
      showMessage("Please select an event first.", "error");
      return;
    }

    setLoading(true);

    try {
      await api.createRegistration({
        eventId: selectedEvent,
        ticketType,
        quantity: Number(quantity),
      });

      showMessage("Your ticket booking was successful!");

      await loadRegistrations();

      setQuantity(1);
    } catch (error) {
      showMessage(error.message || "Booking failed.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (registrationId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    try {
      await api.cancelRegistration(registrationId);

      setRegistrations((previous) =>
        previous.filter(
          (registration) => registration._id !== registrationId
        )
      );

      showMessage("Your booking has been cancelled.");
    } catch (error) {
      showMessage(error.message || "Cancellation failed.", "error");
    }
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <main className="tickets-page">

      {/* PAGE INTRODUCTION */}
      <section className="tickets-heading">
        <div>
          <span className="tickets-eyebrow">
            <Sparkles size={13} />
            YOUR EXPERIENCE STARTS HERE
          </span>

          <h1>Tickets & Bookings</h1>

          <p>
            Secure your place. Experience something extraordinary.
          </p>
        </div>

        <div className="tickets-heading-icon">
          <Ticket size={27} strokeWidth={1.5} />
        </div>
      </section>

      <div className="tickets-layout">

        {/* BOOKING SECTION */}
        <section className="ticket-booking-panel">

          <div className="ticket-section-heading">
            <div>
              <span className="tickets-step">01 / RESERVATION</span>
              <h2>Book your ticket</h2>
              <p>Choose your event and find your experience.</p>
            </div>

            <div className="ticket-heading-icon">
              <Ticket size={21} />
            </div>
          </div>

          {/* EVENT SELECTOR */}
          <div className="ticket-form-group">
            <label htmlFor="event-select">
              Select your event
            </label>

            <div className="ticket-select-wrapper">
              <select
                id="event-select"
                value={selectedEvent}
                onChange={(event) => {
                  setSelectedEvent(event.target.value);
                  setMessage("");
                }}
              >
                <option value="">Choose an event</option>

                {availableEvents.map((event) => (
                  <option
                    key={event._id || event.id}
                    value={event._id || event.id}
                  >
                    {event.title}
                  </option>
                ))}
              </select>
            </div>

            {availableEvents.length === 0 && (
              <p className="ticket-helper">
                No upcoming events are currently available.
              </p>
            )}
          </div>

          {/* SELECTED EVENT */}
          {selected && (
            <div className="selected-event-card">
              {selected.image && (
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="selected-event-image"
                />
              )}

              <div className="selected-event-content">
                <span className="selected-event-label">
                  SELECTED EVENT
                </span>

                <h3>{selected.title}</h3>

                <div className="selected-event-details">
                  <span>
                    <CalendarDays size={15} />
                    {formatDate(selected.date)}
                  </span>

                  <span>
                    <MapPin size={15} />
                    {selected.location || "Location unavailable"}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* TICKET TYPES */}
          <div className="ticket-type-section">
            <div className="ticket-subheading">
              <h3>Choose your experience</h3>
              <span>SELECT ONE</span>
            </div>

            <div className="ticket-types">
              {ticketTypes.map((ticket) => {
                const active = ticketType === ticket.name;

                return (
                  <button
                    type="button"
                    key={ticket.name}
                    className={`ticket-type-card ${
                      active ? "ticket-type-active" : ""
                    }`}
                    onClick={() => setTicketType(ticket.name)}
                  >
                    <div className="ticket-type-top">
                      <span className="ticket-radio">
                        {active && <span />}
                      </span>

                      {ticket.name === "VIP" && (
                        <span className="ticket-popular">
                          EXCLUSIVE
                        </span>
                      )}
                    </div>

                    <h4>{ticket.name}</h4>

                    <div className="ticket-price">
                      ₹{ticket.price.toLocaleString("en-IN")}
                    </div>

                    <p>{ticket.description}</p>

                    <div className="ticket-features">
                      {ticket.features.map((feature) => (
                        <span key={feature}>
                          <CheckCircle2 size={13} />
                          {feature}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* QUANTITY */}
          <div className="ticket-quantity-section">
            <div>
              <label htmlFor="ticket-quantity">
                Number of tickets
              </label>
              <p>Choose between 1 and 10 tickets.</p>
            </div>

            <div className="ticket-quantity-control">
              <button
                type="button"
                onClick={() =>
                  setQuantity((previous) => Math.max(1, previous - 1))
                }
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                onClick={() =>
                  setQuantity((previous) => Math.min(10, previous + 1))
                }
                disabled={quantity >= 10}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          {/* TOTAL */}
          <div className="ticket-checkout">

            <div className="ticket-checkout-details">
              <div>
                <span>Selected ticket</span>
                <strong>{ticketType}</strong>
              </div>

              <div>
                <span>Quantity</span>
                <strong>{quantity}</strong>
              </div>
            </div>

            <div className="ticket-total">
              <div>
                <span>Total amount</span>
                <p>Booking price summary</p>
              </div>

              <strong>
                ₹{total.toLocaleString("en-IN")}
              </strong>
            </div>

            <button
              type="button"
              className="ticket-confirm-button"
              onClick={handleBooking}
              disabled={loading || !selectedEvent}
            >
              {loading ? (
                "Processing booking..."
              ) : (
                <>
                  Confirm Booking
                  <ArrowRight size={17} />
                </>
              )}
            </button>

            <div className="ticket-secure-note">
              <CreditCard size={14} />
              Booking requires an authenticated account.
            </div>
          </div>

          {message && (
            <div
              className={`ticket-message ${
                messageType === "error"
                  ? "ticket-message-error"
                  : "ticket-message-success"
              }`}
              role="status"
            >
              {messageType === "error" ? (
                <XCircle size={17} />
              ) : (
                <CheckCircle2 size={17} />
              )}

              {message}
            </div>
          )}
        </section>

        {/* BOOKING HISTORY */}
        <aside className="my-bookings-panel">

          <div className="booking-panel-heading">
            <div>
              <span className="tickets-step">YOUR ACTIVITY</span>
              <h2>My bookings</h2>
              <p>Your reserved experiences.</p>
            </div>

            <div className="booking-count">
              {registrations.length.toString().padStart(2, "0")}
            </div>
          </div>

          <div className="booking-list">

            {loadingBookings ? (
              <div className="booking-empty">
                Loading your bookings...
              </div>
            ) : registrations.length === 0 ? (
              <div className="booking-empty">
                <div className="booking-empty-icon">
                  <Ticket size={25} />
                </div>

                <h3>No bookings yet</h3>

                <p>
                  Your confirmed event reservations will appear here.
                </p>
              </div>
            ) : (
              registrations.map((registration) => (
                <article
                  className="booking-card"
                  key={registration._id}
                >
                  <div className="booking-card-top">
                    <div className="booking-status-icon">
                      <CheckCircle2 size={18} />
                    </div>

                    <span
                      className={`booking-status ${
                        registration.bookingStatus === "Cancelled"
                          ? "booking-cancelled"
                          : ""
                      }`}
                    >
                      {registration.bookingStatus || "Confirmed"}
                    </span>
                  </div>

                  <h3>
                    {registration.event?.title || "Event Booking"}
                  </h3>

                  <div className="booking-card-details">
                    <span>
                      <Ticket size={14} />
                      {registration.ticketType}
                    </span>

                    <span>
                      <CalendarDays size={14} />
                      {registration.event?.date
                        ? formatDate(registration.event.date)
                        : "Date unavailable"}
                    </span>

                    <span>
                      <Clock3 size={14} />
                      Quantity: {registration.quantity}
                    </span>
                  </div>

                  <div className="booking-card-footer">
                    <div>
                      <span>Total paid</span>
                      <strong>
                        ₹{Number(
                          registration.totalAmount || 0
                        ).toLocaleString("en-IN")}
                      </strong>
                    </div>

                    {registration.bookingStatus === "Confirmed" && (
                      <button
                        type="button"
                        className="booking-cancel-button"
                        onClick={() =>
                          handleCancel(registration._id)
                        }
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  {registration.bookingReference && (
                    <div className="booking-reference">
                      REF: {registration.bookingReference}
                    </div>
                  )}
                </article>
              ))
            )}

          </div>
        </aside>

      </div>
    </main>
  );
}

export default Tickets;
