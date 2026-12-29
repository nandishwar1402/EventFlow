import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
Compass,
Search,
Sparkles,
ArrowUpRight,
MapPin,
CalendarDays,
SlidersHorizontal,
X,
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

export default function Discover({
events = [],
onView,
onEventClick,
onEdit,
onDelete,
}) {
const [activeCategory, setActiveCategory] = useState("All");
const [searchQuery, setSearchQuery] = useState("");

const handleView = onView || onEventClick;

const getEventId = (event) => event?._id || event?.id;

// FILTER EVENTS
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

// FEATURED EVENT FOLLOWS FILTERS
const featuredEvent = filteredEvents[0];

const clearFilters = () => {
setActiveCategory("All");
setSearchQuery("");
};

return (
<motion.div
className="discover-page"
initial={{ opacity: 0, y: 18 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.55, ease: "easeOut" }}
>
{/* PAGE HEADING */}
<section className="discover-heading">
<div className="discover-heading-content">
<span className="eyebrow">
EVENTFLOW / DISCOVERY
</span>

      <h1>
        Discover <span>Experiences.</span>
      </h1>

      <p>
        Find inspiring events, meet new people and create
        unforgettable memories.
      </p>
    </div>

    <motion.div
      className="discover-icon"
      whileHover={{ rotate: 12, scale: 1.06 }}
      transition={{ duration: 0.3 }}
    >
      <Compass size={29} strokeWidth={1.3} />
    </motion.div>
  </section>

  {/* FEATURED EVENT */}
  {featuredEvent && (
    <motion.section
      className="discover-featured"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.1 }}
    >
      {featuredEvent.image && (
        <img
          src={featuredEvent.image}
          alt={featuredEvent.title || "Featured event"}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      )}

      <div className="featured-overlay" />
      <div className="featured-decoration" />

      <div className="featured-content">
        <span className="featured-tag">
          <Sparkles size={14} />
          FEATURED EXPERIENCE
        </span>

        <span className="featured-category">
          {featuredEvent.category || "Experience"}
        </span>

        <h2>{featuredEvent.title || "Untitled event"}</h2>

        <p>
          {featuredEvent.description ||
            "An experience worth discovering. Join us and make unforgettable memories."}
        </p>

        <div className="featured-meta">
          <span>
            <CalendarDays size={14} />
            {featuredEvent.date || "Date to be announced"}
          </span>

          <span>
            <MapPin size={14} />
            {featuredEvent.location || "Location to be announced"}
          </span>
        </div>

        <button
          type="button"
          className="featured-button"
          onClick={() => handleView?.(featuredEvent)}
        >
          Explore Event
          <ArrowUpRight size={17} />
        </button>
      </div>

      <span className="featured-index">
        EXPERIENCE / 001
      </span>
    </motion.section>
  )}

  {/* EVENT COLLECTION */}
  <section className="discover-list-section">
    <div className="discover-list-heading">
      <div>
        <span className="eyebrow">
          FIND YOUR NEXT EXPERIENCE
        </span>

        <h2>
          Explore <span>Events.</span>
        </h2>

        <p>
          A collection of moments waiting to happen.
        </p>
      </div>

      <div className="discover-result-count">
        <span>
          {String(filteredEvents.length).padStart(2, "0")}
        </span>
        <small>EVENTS FOUND</small>
      </div>
    </div>

    {/* SEARCH */}
    <div className="discover-controls">
      <div className="discover-search">
        <Search size={17} />

        <input
          type="search"
          placeholder="Search experiences, categories or locations..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search events"
        />

        {searchQuery && (
          <button
            type="button"
            className="discover-clear-search"
            onClick={() => setSearchQuery("")}
            aria-label="Clear search"
          >
            <X size={15} />
          </button>
        )}
      </div>

      <span className="discover-filter-label">
        <SlidersHorizontal size={14} />
        FILTER BY
      </span>
    </div>

    {/* CATEGORY FILTERS */}
    <div className="category-filters discover-category-filters">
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
          <span className="category-number">
            {String(index + 1).padStart(2, "0")}
          </span>

          {category}
        </motion.button>
      ))}
    </div>

    {/* ACTIVE FILTER INFORMATION */}
    <AnimatePresence>
      {(searchQuery || activeCategory !== "All") && (
        <motion.div
          className="discover-active-filters"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
        >
          <span>
            Showing results
            {activeCategory !== "All" && (
              <>
                {" "}in <strong>{activeCategory}</strong>
              </>
            )}
            {searchQuery && (
              <>
                {" "}for <strong>"{searchQuery}"</strong>
              </>
            )}
          </span>

          <button
            type="button"
            onClick={clearFilters}
          >
            Clear filters <X size={13} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>

    {/* EVENTS GRID */}
    {filteredEvents.length > 0 ? (
      <motion.div
        className="events-grid"
        layout
      >
        <AnimatePresence mode="popLayout">
          {filteredEvents.map((event, index) => (
            <motion.div
              key={getEventId(event) || `${event.title}-${index}`}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
            >
              <EventCard
                event={event}
                index={index}
                onView={() => handleView?.(event)}
                onEdit={() => onEdit?.(event)}
                onDelete={() => onDelete?.(event)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    ) : (
      <motion.div
        className="empty-state discover-empty-state"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="empty-state-icon">
          <Compass size={27} />
        </div>

        <span className="eyebrow">
          NO MATCHES FOUND
        </span>

        <h3>No experiences found.</h3>

        <p>
          Try another search or explore a different category.
        </p>

        <button
          type="button"
          className="featured-button"
          onClick={clearFilters}
        >
          Reset filters
          <ArrowUpRight size={16} />
        </button>
      </motion.div>
    )}
  </section>
</motion.div>

);
}