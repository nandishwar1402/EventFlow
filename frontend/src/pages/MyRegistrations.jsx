import "./MyRegistrations.css";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  CalendarDays,
  MapPin,
  Ticket,
  Clock,
  XCircle,
  RefreshCw,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import api from "../services/api";

export default function MyRegistrations() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  const loadRegistrations = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.getMyRegistrations();

      const data = response.data || response.registrations || [];

      setRegistrations(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Unable to load registrations.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRegistrations();
  }, []);

  const handleCancel = async (registrationId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this registration?"
    );

    if (!confirmed) return;

    setCancellingId(registrationId);
    setError("");

    try {
      await api.cancelRegistration(registrationId);
      await loadRegistrations();
    } catch (err) {
      setError(err.message || "Unable to cancel registration.");
    } finally {
      setCancellingId(null);
    }
  };

  const getEvent = (registration) => {
    return registration.event || registration.eventId || {};
  };

  const formatDate = (date) => {
    if (!date) return "Date not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date not available";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <motion.div
      className="registrations-page"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      {/* PAGE INTRO */}

      <div className="settings-eyebrow registrations-eyebrow">
        <Sparkles size={14} />
        YOUR EVENT ACTIVITY
      </div>

      <div className="registrations-heading">
        <div>
          <h1>
            My Registrations<span>.</span>
          </h1>

          <p>
            Keep track of the events you've joined.
          </p>
        </div>

        <button
          type="button"
          className="settings-save-button registrations-refresh"
          onClick={loadRegistrations}
          disabled={loading}
        >
          <RefreshCw
            size={16}
            className={loading ? "registrations-spinning" : ""}
          />
          Refresh
        </button>
      </div>

      {/* ERROR */}

      {error && (
        <motion.div
          className="settings-message registrations-error"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          role="alert"
        >
          {error}
        </motion.div>
      )}

      {/* LOADING */}

      {loading ? (
        <div className="registrations-empty">
          <RefreshCw
            size={28}
            className="registrations-spinning"
          />
          <p>Loading your registrations...</p>
        </div>
      ) : registrations.length === 0 ? (
        /* EMPTY STATE */

        <motion.div
          className="registrations-empty"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="registrations-empty-icon">
            <Ticket size={32} />
          </div>

          <h2>No registrations yet</h2>

          <p>
            When you register for an event, it will appear here.
          </p>
        </motion.div>
      ) : (
        /* REGISTRATION CARDS */

        <div className="registrations-grid">
          <AnimatePresence>
            {registrations.map((registration) => {
              const event = getEvent(registration);

              const registrationId =
                registration._id || registration.id;

              const status = (
                registration.bookingStatus ||
                registration.status ||
                "registered"
              ).toLowerCase();

              const isCancelled = status === "cancelled";

              return (
                <motion.article
                  className="registration-card"
                  key={registrationId}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="registration-card-top">
                    <div className="registration-ticket-icon">
                      <Ticket size={20} />
                    </div>

                    <span
                      className={`registration-status ${
                        isCancelled ? "cancelled" : "confirmed"
                      }`}
                    >
                      {isCancelled ? (
                        <XCircle size={12} />
                      ) : (
                        <CheckCircle2 size={12} />
                      )}

                      {status}
                    </span>
                  </div>

                  <h2>
                    {event.title ||
                      event.name ||
                      "Untitled event"}
                  </h2>

                  <div className="registration-details">
                    <div className="registration-detail">
                      <CalendarDays size={16} />
                      <span>
                        {formatDate(event.date || event.eventDate)}
                      </span>
                    </div>

                    <div className="registration-detail">
                      <MapPin size={16} />
                      <span>
                        {event.location || "Location not available"}
                      </span>
                    </div>

                    <div className="registration-detail">
                      <Clock size={16} />
                      <span>
                        Registered{" "}
                        {formatDate(
                          registration.bookingDate ||
                          registration.createdAt ||
                          registration.registrationDate
                        )}
                      </span>
                    </div>
                  </div>

                  <div className="registration-card-footer">
                    <div className="registration-ticket-type">
                      {registration.ticketType || "Standard"} Ticket
                      {registration.quantity > 1 &&
                        ` × ${registration.quantity}`}
                    </div>

                    {!isCancelled && (
                      <button
                        type="button"
                        className="registration-cancel-button"
                        disabled={cancellingId === registrationId}
                        onClick={() => handleCancel(registrationId)}
                      >
                        <XCircle size={15} />

                        {cancellingId === registrationId
                          ? "Cancelling..."
                          : "Cancel registration"}
                      </button>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
}