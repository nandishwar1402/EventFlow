import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
CalendarDays,
Users,
Search,
Plus,
ArrowUpRight,
Sparkles,
X,
SlidersHorizontal,
ChartNoAxesCombined,
} from "lucide-react";

import EventCard from "./EventCard";

const categories = [
"All",
"Music",
"Technology",
"Art",
"Education",
"Sports",
"Other",
];

export default function MyEvents({
events = [],
onCreateEvent,
onView,
onEdit,
onDelete,
}) {
const [activeCategory, setActiveCategory] = useState("All");
const [searchQuery, setSearchQuery] = useState("");

const totalRegistrations = events.reduce(
(total, event) => total + Number(event.attendees || 0),
0
);

const upcomingEvents = events.filter((event) => {
if (!event.date) return false;

const parsedDate = new Date(event.date);

return (
  !Number.isNaN(parsedDate.getTime()) &&
  parsedDate >= new Date(new Date().setHours(0, 0, 0, 0))
);

}).length;

const filteredEvents = useMemo(() => {
const search = searchQuery.trim().toLowerCase();

return events.filter((event) => {
  const matchesCategory =
    activeCategory === "All" ||
    event.category === activeCategory;

  const matchesSearch =
    !search ||
    event.title?.toLowerCase().includes(search) ||
    event.category?.toLowerCase().includes(search) ||
    event.location?.toLowerCase().includes(search) ||
    event.description?.toLowerCase().includes(search);

  return matchesCategory && matchesSearch;
});

}, [events, activeCategory, searchQuery]);

const clearFilters = () => {
setActiveCategory("All");
setSearchQuery("");
};

return (
<motion.div
className="my-events-page"
initial={{ opacity: 0, y: 18 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.5, ease: "easeOut" }}
>
<section className="my-events-heading">
<div className="my-events-heading-content">
<span className="eyebrow">EVENTFLOW / MANAGEMENT</span>

      <h1>
        My <span>Events.</span>
      </h1>

      <p>
        Manage, organize and track all your experiences
        from one workspace.
      </p>
    </div>

    <motion.button
      type="button"
      className="create-event-button my-events-create"
      onClick={onCreateEvent}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.97 }}
    >
      <Plus size={17} />
      Create Event
      <ArrowUpRight size={15} />
    </motion.button>
  </section>

  <section className="my-events-stats">
    <motion.article
      className="my-events-stat"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <div className="my-events-stat-top">
        <div className="my-events-stat-icon">
          <CalendarDays size={20} />
        </div>
        <span className="my-events-stat-index">OVERVIEW / 01</span>
      </div>

      <div className="my-events-stat-value">
        <h2>{events.length.toLocaleString("en-IN")}</h2>
        <ArrowUpRight size={18} />
      </div>

      <div className="my-events-stat-bottom">
        <span>Total Events</span>
        <span>CREATED</span>
      </div>
    </motion.article>

    <motion.article
      className="my-events-stat"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="my-events-stat-top">
        <div className="my-events-stat-icon">
          <Users size={20} />
        </div>
        <span className="my-events-stat-index">OVERVIEW / 02</span>
      </div>

      <div className="my-events-stat-value">
        <h2>{totalRegistrations.toLocaleString("en-IN")}</h2>
        <ArrowUpRight size={18} />
      </div>

      <div className="my-events-stat-bottom">
        <span>Total Registrations</span>
        <span>BOOKINGS</span>
      </div>
    </motion.article>

    <motion.article
      className="my-events-stat"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="my-events-stat-top">
        <div className="my-events-stat-icon">
          <ChartNoAxesCombined size={20} />
        </div>
        <span className="my-events-stat-index">OVERVIEW / 03</span>
      </div>

      <div className="my-events-stat-value">
        <h2>{upcomingEvents}</h2>
        <ArrowUpRight size={18} />
      </div>

      <div className="my-events-stat-bottom">
        <span>Upcoming Events</span>
        <span>SCHEDULED</span>
      </div>
    </motion.article>
  </section>

  <section className="my-events-list">
    <div className="my-events-list-heading">
      <div>
        <span className="eyebrow">YOUR COLLECTION / 001</span>

        <h2>
          Created <span>Events.</span>
        </h2>

        <p>Everything you've organized, in one place.</p>
      </div>

      <div className="my-events-count">
        <span>{String(filteredEvents.length).padStart(2, "0")}</span>
        <small>EVENTS FOUND</small>
      </div>
    </div>

    <div className="my-events-controls">
      <div className="my-events-search">
        <Search size={17} />

        <input
          type="search"
          placeholder="Search your events, categories or locations..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search your events"
        />

        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            aria-label="Clear search"
          >
            <X size={15} />
          </button>
        )}
      </div>

      <span className="my-events-filter-label">
        <SlidersHorizontal size={14} />
        FILTER COLLECTION
      </span>
    </div>

    <div className="category-filters my-events-category-filters">
      {categories.map((category, index) => (
        <motion.button
          key={category}
          type="button"
          className={
            activeCategory === category
              ? "category-button active"
              : "category-button"
          }
          onClick={() => setActiveCategory(category)}
          whileTap={{ scale: 0.95 }}
        >
          <span className="my-events-category-number">
            {String(index + 1).padStart(2, "0")}
          </span>
          {category}
        </motion.button>
      ))}
    </div>

    <AnimatePresence>
      {(searchQuery || activeCategory !== "All") && (
        <motion.div
          className="my-events-active-filters"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
        >
          <span>
            Filtered collection
            {activeCategory !== "All" && (
              <> · <strong>{activeCategory}</strong></>
            )}
            {searchQuery && (
              <> · <strong>"{searchQuery}"</strong></>
            )}
          </span>

          <button type="button" onClick={clearFilters}>
            Reset filters <X size={13} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>

    {filteredEvents.length > 0 ? (
      <motion.div className="events-grid" layout>
        <AnimatePresence mode="popLayout">
          {filteredEvents.map((event, index) => (
            <motion.div
              key={event._id || event.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
            >
              <EventCard
                event={event}
                index={index}
                onView={onView}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    ) : (
      <motion.div
        className="empty-state my-events-empty"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="my-events-empty-icon">
          <CalendarDays size={27} />
        </div>

        <span className="eyebrow">EMPTY COLLECTION</span>

        <h3>
          {events.length === 0
            ? "Your story starts here."
            : "No events found."}
        </h3>

        <p>
          {events.length === 0
            ? "Create your first event and start building experiences."
            : "Try another search or reset your category filters."}
        </p>

        <button
          type="button"
          className="create-event-button"
          onClick={
            events.length === 0 ? onCreateEvent : clearFilters
          }
        >
          {events.length === 0 ? (
            <>
              <Plus size={16} />
              Create Your First Event
            </>
          ) : (
            <>
              Reset Filters
              <ArrowUpRight size={16} />
            </>
          )}
        </button>
      </motion.div>
    )}
  </section>

  <div className="my-events-footer-note">
    <Sparkles size={14} />
    <span>YOUR EXPERIENCES. YOUR COMMUNITY. YOUR STORY.</span>
  </div>
</motion.div>

);
}