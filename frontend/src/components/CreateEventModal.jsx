
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  X,
  CalendarDays,
  MapPin,
  Sparkles,
  Plus,
  Pencil,
  Image,
  FileText,
  Clock,
  User,
} from "lucide-react";

const initialForm = {
  title: "",
  category: "Music",
  date: "",
  time: "",
  location: "",
  organizer: "",
  description: "",
  image: "",
};

const categories = [
  "Music",
  "Technology",
  "Art",
  "Education",
  "Sports",
  "Other",
];

function formatDateForInput(date) {
  if (!date) return "";

  const value = String(date);

  if (/^\d{4}-\d{2}-\d{2}/.test(value)) {
    return value.slice(0, 10);
  }

  return "";
}

export default function CreateEventModal({
  onClose,
  onSubmit,
  initialData,
}) {
  const isEditing = Boolean(initialData);

  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || "",
        category: initialData.category || "Music",
        date: formatDateForInput(initialData.date),
        time: initialData.time || "",
        location: initialData.location || "",
        organizer: initialData.organizer || "",
        description: initialData.description || "",
        image: initialData.image || "",
      });
    } else {
      setForm({ ...initialForm });
    }

    setError("");
    setSaving(false);
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (saving) return;

    if (
      !form.title.trim() ||
      !form.date ||
      !form.time ||
      !form.location.trim() ||
      !form.organizer.trim() ||
      !form.description.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    const eventData = {
      title: form.title.trim(),
      category: form.category,
      date: form.date,
      time: form.time,
      location: form.location.trim(),
      organizer: form.organizer.trim(),
      description: form.description.trim(),
      image: form.image.trim(),
    };

    try {
      setSaving(true);
      setError("");

      await onSubmit?.(eventData);
    } catch (err) {
      setError(err.message || "Unable to save event.");
      setSaving(false);
    }
  };

  return (
    <motion.div
      className="event-modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <motion.div
        className="event-modal chrome-create-modal"
        initial={{ opacity: 0, y: 35, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 25, scale: 0.96 }}
        transition={{ duration: 0.35 }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <span className="eyebrow">
              EVENTFLOW / {isEditing ? "EDIT EVENT" : "NEW EXPERIENCE"}
            </span>

            <h2>
              {isEditing
                ? "Refine your experience"
                : "Create an experience"}
            </h2>

            <p>
              Bring people together through something memorable.
            </p>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-field">
            <label htmlFor="event-title">EVENT NAME *</label>

            <input
              id="event-title"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Give your event a name"
              maxLength={80}
              required
            />
          </div>

          <div className="modal-field">
            <label htmlFor="event-category">CATEGORY</label>

            <select
              id="event-category"
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="modal-two-columns">
            <div className="modal-field">
              <label htmlFor="event-date">
                <CalendarDays size={13} />
                EVENT DATE *
              </label>

              <input
                id="event-date"
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="modal-field">
              <label htmlFor="event-time">
                <Clock size={13} />
                EVENT TIME *
              </label>

              <input
                id="event-time"
                type="time"
                name="time"
                value={form.time}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="modal-field">
            <label htmlFor="event-location">
              <MapPin size={13} />
              LOCATION *
            </label>

            <input
              id="event-location"
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="City or venue"
              required
            />
          </div>

          <div className="modal-field">
            <label htmlFor="event-organizer">
              <User size={13} />
              ORGANIZER NAME *
            </label>

            <input
              id="event-organizer"
              name="organizer"
              value={form.organizer}
              onChange={handleChange}
              placeholder="Enter organizer name"
              required
            />
          </div>

          <div className="modal-field">
            <label htmlFor="event-image">
              <Image size={13} />
              EVENT IMAGE URL
            </label>

            <input
              id="event-image"
              type="url"
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="https://example.com/event-image.jpg"
            />
          </div>

          <div className="modal-field">
            <label htmlFor="event-description">
              <FileText size={13} />
              DESCRIPTION *
            </label>

            <textarea
              id="event-description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Tell people what makes this event special..."
              rows={4}
              maxLength={500}
              required
            />

            <span className="modal-character-count">
              {form.description.length}/500
            </span>
          </div>

          {error && (
            <motion.p
              className="modal-error"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {error}
            </motion.p>
          )}

          <div className="modal-footer">
            <span>
              <Sparkles size={14} />
              MAKE IT MEMORABLE
            </span>

            <button
              type="submit"
              className="modal-submit"
              disabled={saving}
            >
              {saving ? (
                "Saving..."
              ) : isEditing ? (
                <>
                  <Pencil size={16} />
                  Save changes
                </>
              ) : (
                <>
                  <Plus size={16} />
                  Create event
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
