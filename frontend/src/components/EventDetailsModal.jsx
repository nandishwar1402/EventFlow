
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  CalendarDays,
  MapPin,
  Users,
  Sparkles,
  Pencil,
  Trash2,
  ArrowUpRight,
  Ticket,
} from "lucide-react";

const fallbackImage =
  "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1200";

export default function EventDetailsModal({
  event,
  onClose,
  onEdit,
  onDelete,
}) {
  if (!event) return null;

  const handleEdit = () => {
    if (typeof onEdit === "function") {
      onEdit(event);
    }
  };

  const handleDelete = () => {
    if (typeof onDelete === "function") {
      onDelete(event);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="event-modal-overlay details-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) onClose?.();
        }}
      >
        <motion.div
          className="event-details-modal chrome-details-modal"
          initial={{ opacity: 0, y: 35, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 25, scale: 0.96 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-details-title"
        >
          <button
            className="modal-close details-close"
            type="button"
            onClick={onClose}
            aria-label="Close event details"
          >
            <X size={19} />
          </button>

          <div className="details-image">
            <img
              src={event.image || fallbackImage}
              alt={event.title || "Event"}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = fallbackImage;
              }}
            />

            <div className="details-image-overlay" />

            <span className="details-category">
              <Sparkles size={13} />
              {event.category || "General"}
            </span>

            <span className="details-image-label">
              EVENTFLOW / FEATURED EXPERIENCE
            </span>
          </div>

          <div className="details-content">
            <div className="details-heading">
              <span className="eyebrow">
                EVENTFLOW / EXPERIENCE
              </span>

              <h2 id="event-details-title">
                {event.title}
              </h2>

              <p className="details-description">
                {event.description ||
                  "An unforgettable experience awaits."}
              </p>
            </div>

            <div className="details-information">
              <div className="details-info-card">
                <div className="details-info-icon">
                  <CalendarDays size={19} />
                </div>
                <span>
                  <small>EVENT DATE</small>
                  <strong>
                    {event.date || "Date to be announced"}
                  </strong>
                </span>
              </div>

              <div className="details-info-card">
                <div className="details-info-icon">
                  <MapPin size={19} />
                </div>
                <span>
                  <small>LOCATION</small>
                  <strong>
                    {event.location || "Location to be announced"}
                  </strong>
                </span>
              </div>

              <div className="details-info-card">
                <div className="details-info-icon">
                  <Users size={19} />
                </div>
                <span>
                  <small>EXPECTED ATTENDEES</small>
                  <strong>
                    {Number(event.attendees || 0).toLocaleString("en-IN")}
                  </strong>
                </span>
              </div>
            </div>

            <div className="details-highlight">
              <div className="details-highlight-icon">
                <Ticket size={18} />
              </div>

              <div>
                <strong>Be part of the experience</strong>
                <p>
                  Discover new experiences, connect with people,
                  and create memorable moments.
                </p>
              </div>

              <ArrowUpRight size={19} />
            </div>

            <div className="details-footer">
              <span>MAKE EVERY MOMENT COUNT.</span>

              <div>
                <button
                  type="button"
                  className="details-action edit"
                  onClick={handleEdit}
                >
                  <Pencil size={14} />
                  Edit Event
                </button>

                <button
                  type="button"
                  className="details-action delete"
                  onClick={handleDelete}
                >
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
  