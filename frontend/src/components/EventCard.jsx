import { useState } from "react";
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  MapPin,
  CalendarDays,
  Sparkles,
  Trash2,
  Pencil,
  Users,
} from "lucide-react";

const fallbackImage =
  "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1000";

export default function EventCard({
  event,
  index = 0,
  onDelete,
  onEdit,
  onView,
  onClick,
}) {
  const [imageError, setImageError] = useState(false);

  const imageSrc =
    !imageError && event.image
      ? event.image
      : fallbackImage;

  // Edit event
  const handleEdit = (e) => {
    e.stopPropagation();
    onEdit?.(event);
  };

  // Delete event
  const handleDelete = (e) => {
    e.stopPropagation();
    onDelete?.(event._id || event.id);
  };

  // Open event details
  const handleView = () => {
    if (onView) {
      onView(event);
    } else if (onClick) {
      onClick(event);
    }
  };

  return (
    <motion.article
      className="event-card chrome-event-card"
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: "easeOut",
      }}
      whileHover={{
        y: -7,
        transition: { duration: 0.25 },
      }}
      onClick={handleView}
      tabIndex={0}
      role="button"
      aria-label={`View ${event.title}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleView();
        }
      }}
    >
      {/* IMAGE SECTION */}
      <div className="event-image-wrap">
        <img
          src={imageSrc}
          alt={event.title}
          className="event-image"
          loading="lazy"
          onError={() => setImageError(true)}
        />

        <div className="event-image-overlay" />

        <span className="event-category">
          <Sparkles size={13} />
          {event.category || "General"}
        </span>

        {/* ACTION BUTTONS */}
        <div className="event-image-actions">
          <motion.button
            type="button"
            className="event-action-button"
            onClick={handleEdit}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label={`Edit ${event.title}`}
            title="Edit event"
          >
            <Pencil size={15} />
          </motion.button>

          <motion.button
            type="button"
            className="event-action-button delete-action"
            onClick={handleDelete}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label={`Delete ${event.title}`}
            title="Delete event"
          >
            <Trash2 size={15} />
          </motion.button>
        </div>

        <motion.div
          className="event-open-icon"
          whileHover={{ rotate: 45 }}
        >
          <ArrowUpRight size={20} />
        </motion.div>
      </div>

      {/* EVENT INFORMATION */}
      <div className="event-card-content">
        <div className="event-card-heading">
          <h3>{event.title}</h3>
        </div>

        <p className="event-description">
          {event.description ||
            "Discover an experience filled with creativity, connection and unforgettable moments."}
        </p>

        {/* EVENT DETAILS */}
        <div className="event-meta">
          <div className="event-meta-item">
            <CalendarDays size={15} />
            <span>
              {event.date
                ? new Date(event.date).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })
                : "Date not set"}
            </span>
          </div>

          <div className="event-meta-item">
            <MapPin size={15} />
            <span>
              {event.location || "Location not set"}
            </span>
          </div>

          <div className="event-meta-item">
            <Users size={15} />
            <span>
              {Number(event.attendees || 0).toLocaleString("en-IN")} attendees
            </span>
          </div>
        </div>

        {/* CARD FOOTER */}
        <div className="event-card-footer">
          <span className="event-status">
            <span className="status-dot" />
            Upcoming event
          </span>

          <span className="event-view-label">
            Explore event
            <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </motion.article>
  );
}