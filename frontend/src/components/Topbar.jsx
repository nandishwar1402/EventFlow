import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
Search,
Bell,
Plus,
X,
CalendarDays,
ArrowUpRight
} from "lucide-react";

const pageInfo = {
Overview: {
eyebrow: "YOUR EVENT SPACE",
title: "Overview"
},
Discover: {
eyebrow: "EXPLORE EXPERIENCES",
title: "Discover"
},
"My Events": {
eyebrow: "YOUR COLLECTION",
title: "My Events"
},
Tickets: {
eyebrow: "YOUR BOOKINGS",
title: "Tickets"
},
"My Registrations": {
eyebrow: "YOUR EVENT ACTIVITY",
title: "My Registrations"
},
Community: {
eyebrow: "CONNECT & SHARE",
title: "Community"
},
Settings: {
eyebrow: "PERSONALISE YOUR SPACE",
title: "Settings"
}
};

export default function Topbar({
onCreateEvent,
searchQuery = "",
onSearchChange,
activePage = "Overview"
}) {
const [showNotifications, setShowNotifications] = useState(false);

const currentPage = pageInfo[activePage] || pageInfo.Overview;

return (
<motion.header
initial={{ opacity: 0, y: -12 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.5 }}
className="topbar chrome-topbar"
>
<div className="topbar-heading">
<span className="eyebrow">
{currentPage.eyebrow}
</span>

    <h2>{currentPage.title}</h2>
  </div>

  <div className="topbar-actions">
    {/* Search */}
    <label className="search-box chrome-search">
      <Search size={17} />

      <input
        type="search"
        placeholder="Search events..."
        value={searchQuery}
        onChange={(e) => onSearchChange?.(e.target.value)}
        aria-label="Search events"
      />

      <kbd>⌘ K</kbd>
    </label>

    {/* Notifications */}
    <div className="notification-wrapper">
      <motion.button
        className={`icon-button notification-button ${
          showNotifications ? "notification-active" : ""
        }`}
        type="button"
        aria-label="Notifications"
        aria-expanded={showNotifications}
        onClick={() => setShowNotifications((prev) => !prev)}
        whileTap={{ scale: 0.92 }}
      >
        <Bell size={18} />
        <span className="notification-dot" />
      </motion.button>

      <AnimatePresence>
        {showNotifications && (
          <motion.div
            className="notification-panel"
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            <div className="notification-header">
              <div>
                <span>UPDATES</span>
                <h3>Notifications</h3>
              </div>

              <button
                type="button"
                onClick={() => setShowNotifications(false)}
                aria-label="Close notifications"
              >
                <X size={17} />
              </button>
            </div>

            <div className="notification-empty">
              <div className="notification-empty-icon">
                <CalendarDays size={21} />
              </div>

              <strong>You're all caught up</strong>

              <p>
                New event updates and activity will appear here.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>

    {/* Create Event */}
    <motion.button
      className="create-button chrome-create-button"
      type="button"
      onClick={onCreateEvent}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
    >
      <Plus size={17} />
      <span>Create event</span>
      <ArrowUpRight size={14} className="create-button-arrow" />
    </motion.button>
  </div>
</motion.header>

);
}