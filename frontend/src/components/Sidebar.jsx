
import { motion } from "framer-motion";

import {
  LayoutDashboard,
  Compass,
  CalendarDays,
  Ticket,
  Users,
  Settings,
  Sparkles,
  ChevronRight,
  LogOut,
  ChartNoAxesCombined,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import api from "../services/api";

const navigation = [
  { name: "Overview", icon: LayoutDashboard, number: "01" },
  { name: "Discover", icon: Compass, number: "02" },
  { name: "My Events", icon: CalendarDays, number: "03" },
  { name: "Tickets", icon: Ticket, number: "04" },
  { name: "My Registrations", icon: CalendarDays, number: "05" },
  { name: "Community", icon: Users, number: "06" },
  {
    name: "DSA Analytics",
    icon: ChartNoAxesCombined,
    number: "07",
  },
];

export default function Sidebar({
  activePage = "Overview",
  onNavigate,
}) {
  const navigate = useNavigate();

  let user = {};

  try {
    user = JSON.parse(
      localStorage.getItem("eventflow-user") || "{}"
    );
  } catch {
    user = {};
  }

  const userName = user.name || "EventFlow User";

  const userRole =
    user.role === "organizer"
      ? "Event Organizer"
      : user.role === "admin"
      ? "Administrator"
      : user.role === "attendee"
      ? "Event Attendee"
      : "Member";

  const avatarLetter =
    userName.trim().charAt(0).toUpperCase() || "U";

  const handleLogout = () => {
    api.logout();
    navigate("/login", { replace: true });
  };

  return (
    <motion.aside
      className="chrome-sidebar"
      initial={{ x: -30, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* BRAND */}

      <button
        className="chrome-brand"
        onClick={() => onNavigate?.("Overview")}
        aria-label="Go to EventFlow overview"
      >
        <span className="brand-symbol">
          <svg
            viewBox="0 0 48 48"
            className="dragon-logo"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M34 7 C29 4 22 5 18 9 L12 7 L15 13 C10 16 8 22 10 27 C11 34 17 39 25 39 C31 39 36 35 38 29 L33 32 L35 26 C39 20 36 13 30 11 L25 14 L20 13 L25 9 C28 8 31 8 34 7Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <circle
              cx="29"
              cy="13"
              r="1.2"
              fill="currentColor"
            />

            <path
              d="M31 19 H20 C17 19 16 21 16 23 C16 25 18 26 20 26 H27 M19 26 C17 26 16 28 16 30 C16 32 18 34 21 34 H32"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>

        <span className="brand-name">
          EVENT<span>FLOW</span>.
        </span>
      </button>

      {/* MAIN NAVIGATION */}

      <div className="sidebar-menu">
        <div className="nav-label">
          <span>WORKSPACE</span>
          <span>01 — 07</span>
        </div>

        <nav className="nav-links">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.name;

            return (
              <motion.button
                key={item.name}
                type="button"
                className={`chrome-nav-link ${
                  isActive ? "active" : ""
                }`}
                onClick={() => onNavigate?.(item.name)}
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.98 }}
                aria-current={
                  isActive ? "page" : undefined
                }
              >
                {isActive && (
                  <span className="nav-active-indicator" />
                )}

                <Icon size={16} strokeWidth={1.7} />

                <span>{item.name}</span>

                <span className="nav-number">
                  {item.number}
                </span>
              </motion.button>
            );
          })}
        </nav>
      </div>

      {/* PREFERENCES */}

      <div className="sidebar-bottom">
        <div className="nav-label">
          <span>PREFERENCES</span>
        </div>

        <button
          type="button"
          className={`chrome-nav-link ${
            activePage === "Settings" ? "active" : ""
          }`}
          onClick={() => onNavigate?.("Settings")}
        >
          {activePage === "Settings" && (
            <span className="nav-active-indicator" />
          )}

          <Settings size={16} strokeWidth={1.7} />

          <span>Settings</span>
        </button>

        {/* WORKSPACE PROMO */}

        <div className="sidebar-promo">
          <div className="promo-icon">
            <Sparkles size={17} />
          </div>

          <span className="promo-label">YOUR SPACE</span>

          <h4>Make every moment count.</h4>

          <p>
            Discover experiences and build connections.
          </p>

          <button
            type="button"
            onClick={() => onNavigate?.("Discover")}
          >
            Explore
            <ChevronRight size={13} />
          </button>
        </div>
      </div>

      {/* DYNAMIC USER PROFILE */}

      <div className="chrome-profile">
        <div className="avatar">{avatarLetter}</div>

        <div className="profile-info">
          <p>{userName}</p>
          <span>{userRole}</span>
        </div>

        <span className="profile-status" />
      </div>

      {/* LOGOUT */}

      <button
        type="button"
        className="chrome-nav-link"
        onClick={handleLogout}
        style={{ marginTop: "12px" }}
      >
        <LogOut size={16} strokeWidth={1.7} />
        <span>Logout</span>
      </button>

      {/* FOOTER */}

      <div className="sidebar-footer">
        <span>EVENTFLOW®</span>
        <span>VERSION 1.0</span>
      </div>
    </motion.aside>
  );
}
