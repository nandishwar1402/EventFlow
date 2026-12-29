
import React, { useEffect, useMemo, useState } from "react";
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import HeroSection from "./components/HeroSection";
import StatCard from "./components/StatCard";
import EventCard from "./components/EventCard";
import BrandIntro from "./components/BrandIntro";
import CreateEventModal from "./components/CreateEventModal";
import EventDetailsModal from "./components/EventDetailsModal";
import ProtectedRoute from "./components/ProtectedRoute";

import Discover from "./components/Discover";
import MyEvents from "./components/MyEvents";
import Tickets from "./components/Tickets";
import Community from "./components/Community";
import Settings from "./components/Settings";

import MyRegistrations from "./pages/MyRegistrations";
import DSAAnalytics from "./pages/DSAAnalytics";

import Login from "./pages/Login";
import Register from "./pages/Register";

import api from "./services/api";

import {
  CalendarDays,
  Users,
  Ticket,
  TrendingUp,
  Wifi,
  WifiOff,
} from "lucide-react";

// ==================================
// INITIAL DEMO EVENTS
// ==================================

const initialEvents = [
  {
    _id: "sample-1",
    title: "The Sound of Tomorrow",
    category: "Music",
    date: "2027-01-20",
    time: "6:00 PM",
    location: "Hyderabad",
    venue: "Convention Centre",
    description: "An evening celebrating music and creativity.",
    organizer: "EventFlow",
    attendees: 245,
    capacity: 500,
    price: 499,
    image: "",
  },
  {
    _id: "sample-2",
    title: "Creative Minds Collective",
    category: "Art",
    date: "2027-01-22",
    time: "10:00 AM",
    location: "Bangalore",
    venue: "Art District",
    description: "A gathering for creative minds.",
    organizer: "EventFlow",
    attendees: 180,
    capacity: 300,
    price: 299,
    image: "",
  },
  {
    _id: "sample-3",
    title: "Future of Intelligence",
    category: "Technology",
    date: "2027-01-28",
    time: "9:00 AM",
    location: "Hyderabad",
    venue: "Tech Park",
    description: "Explore emerging technology and innovation.",
    organizer: "EventFlow",
    attendees: 320,
    capacity: 600,
    price: 599,
    image: "",
  },
];

// ==================================
// MAIN DASHBOARD
// ==================================

function Dashboard() {
  const [showIntro, setShowIntro] = useState(true);
  const [activePage, setActivePage] = useState("Overview");

  const [events, setEvents] = useState(() => {
    try {
      const savedEvents = localStorage.getItem("eventflow-events");

      return savedEvents
        ? JSON.parse(savedEvents)
        : initialEvents;
    } catch {
      return initialEvents;
    }
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const [backendConnected, setBackendConnected] = useState(false);
  const [loading, setLoading] = useState(true);

  // ==================================
  // LOAD EVENTS FROM BACKEND
  // ==================================

  useEffect(() => {
    let mounted = true;

    const loadEvents = async () => {
      try {
        const response = await api.getEvents();

        const receivedEvents = Array.isArray(response)
          ? response
          : response.events || response.data || [];

        if (mounted && Array.isArray(receivedEvents)) {
          setEvents(receivedEvents);
          setBackendConnected(true);
        }
      } catch (error) {
        console.error("Event loading failed:", error.message);

        if (mounted) {
          setBackendConnected(false);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadEvents();

    return () => {
      mounted = false;
    };
  }, []);

  // ==================================
  // SAVE EVENTS LOCALLY
  // ==================================

  useEffect(() => {
    localStorage.setItem(
      "eventflow-events",
      JSON.stringify(events)
    );
  }, [events]);

  // ==================================
  // FILTER EVENTS
  // ==================================

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesCategory =
        activeCategory === "All" ||
        event.category === activeCategory;

      const query = searchQuery.toLowerCase().trim();

      const matchesSearch =
        (event.title || "").toLowerCase().includes(query) ||
        (event.location || "").toLowerCase().includes(query) ||
        (event.category || "").toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [events, activeCategory, searchQuery]);

  // ==================================
  // DASHBOARD STATISTICS
  // ==================================

  const totalEvents = events.length;

  const totalRegistrations = events.reduce(
    (total, event) =>
      total + Number(event.attendees || 0),
    0
  );

  const upcomingEvents = events.filter((event) => {
    if (!event.date) return false;

    const eventDate = new Date(event.date);

    return (
      !Number.isNaN(eventDate.getTime()) &&
      eventDate >= new Date()
    );
  }).length;

  // ==================================
  // OPEN CREATE MODAL
  // ==================================

  const openCreateModal = () => {
    setEditingEvent(null);
    setSelectedEvent(null);
    setShowCreateModal(true);
  };

  // ==================================
  // CREATE EVENT
  // ==================================

  const handleCreateEvent = async (eventData) => {
    try {
      let newEvent;

      if (backendConnected) {
        const response = await api.createEvent(eventData);

        newEvent =
          response.event ||
          response.data ||
          response;
      } else {
        newEvent = {
          ...eventData,
          _id: `local-${Date.now()}`,
          attendees: Number(eventData.attendees || 0),
        };
      }

      setEvents((previous) => [
        newEvent,
        ...previous,
      ]);

      setShowCreateModal(false);
    } catch (error) {
      console.error("Create event failed:", error);

      alert(error.message || "Unable to create event.");
      throw error;
    }
  };

  // ==================================
  // UPDATE EVENT
  // ==================================

  const handleUpdateEvent = async (eventData) => {
    if (!editingEvent) return;

    const id = editingEvent._id || editingEvent.id;

    try {
      let updatedEvent = {
        ...editingEvent,
        ...eventData,
        _id: id,
      };

      const isRealBackendEvent =
        backendConnected &&
        id &&
        !String(id).startsWith("local-") &&
        !String(id).startsWith("sample-");

      if (isRealBackendEvent) {
        const response = await api.updateEvent(
          id,
          eventData
        );

        const serverEvent =
          response.event ||
          response.data ||
          response;

        updatedEvent = {
          ...editingEvent,
          ...serverEvent,
          ...eventData,
          _id: serverEvent._id || id,
        };
      }

      setEvents((previous) =>
        previous.map((event) => {
          const eventId = event._id || event.id;

          return String(eventId) === String(id)
            ? updatedEvent
            : event;
        })
      );

      setEditingEvent(null);
      setShowCreateModal(false);
      setSelectedEvent(null);
    } catch (error) {
      console.error("Event update failed:", error);

      alert(error.message || "Unable to update event.");
      throw error;
    }
  };

  // ==================================
  // DELETE EVENT
  // ==================================

  const handleDeleteEvent = async (event) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmed) return;

    try {
      const id = event._id || event.id;

      const isRealBackendEvent =
        backendConnected &&
        id &&
        !String(id).startsWith("local-") &&
        !String(id).startsWith("sample-");

      if (isRealBackendEvent) {
        await api.deleteEvent(id);
      }

      setEvents((previous) =>
        previous.filter((item) => {
          const itemId = item._id || item.id;

          return String(itemId) !== String(id);
        })
      );

      setSelectedEvent(null);
      setEditingEvent(null);
      setShowCreateModal(false);
    } catch (error) {
      console.error("Event deletion failed:", error);

      alert(error.message || "Unable to delete event.");
    }
  };

  // ==================================
  // OPEN EVENT DETAILS
  // ==================================

  const openEventDetails = (event) => {
    setSelectedEvent(event);
  };

  // ==================================
  // OPEN EDIT MODAL
  // ==================================

  const openEditModal = (event) => {
    setEditingEvent(event);
    setSelectedEvent(null);
    setShowCreateModal(true);
  };

  // ==================================
  // CLOSE MODALS
  // ==================================

  const closeCreateModal = () => {
    setShowCreateModal(false);
    setEditingEvent(null);
  };

  const closeDetailsModal = () => {
    setSelectedEvent(null);
  };

  const categories = [
    "All",
    "Music",
    "Technology",
    "Art",
    "Education",
    "Sports",
  ];

  // ==================================
  // INTRO SCREEN
  // ==================================

  if (showIntro) {
    return (
      <BrandIntro
        onComplete={() => setShowIntro(false)}
      />
    );
  }

  // ==================================
  // DASHBOARD UI
  // ==================================

  return (
    <div className="app-container">

      {/* SIDEBAR */}

      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="main-content">

        {/* TOPBAR */}

        <Topbar
          activePage={activePage}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onCreateEvent={openCreateModal}
        />

        <div className="dashboard-content">

          {/* OVERVIEW */}

          {activePage === "Overview" && (
            <>
              <div className="connection-status">
                {backendConnected ? (
                  <>
                    <Wifi size={16} />
                    Backend connected
                  </>
                ) : (
                  <>
                    <WifiOff size={16} />
                    Offline demo mode
                  </>
                )}
              </div>

              <HeroSection
                onCreateEvent={openCreateModal}
              />

              <section className="stats-grid">

                <StatCard
                  title="Total Events"
                  value={totalEvents}
                  icon={<CalendarDays />}
                  trend="Events created"
                />

                <StatCard
                  title="Registrations"
                  value={totalRegistrations}
                  icon={<Users />}
                  trend="Total attendees"
                />

                <StatCard
                  title="Upcoming Events"
                  value={upcomingEvents}
                  icon={<Ticket />}
                  trend="Coming soon"
                />

                <StatCard
                  title="Event Activity"
                  value="Active"
                  icon={<TrendingUp />}
                  trend="Your workspace"
                />

              </section>

              <section className="overview-events">

                <div className="section-heading">
                  <div>
                    <h2>Explore Events</h2>
                    <p>
                      Discover what's happening next.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setActivePage("Discover")
                    }
                  >
                    View all
                  </button>
                </div>

                <div className="category-filters">
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      className={
                        activeCategory === category
                          ? "active"
                          : ""
                      }
                      onClick={() =>
                        setActiveCategory(category)
                      }
                    >
                      {category}
                    </button>
                  ))}
                </div>

                {loading ? (
                  <p>Loading events...</p>
                ) : filteredEvents.length === 0 ? (
                  <p>No events found.</p>
                ) : (
                  <div className="events-grid">
                    {filteredEvents.map((event, index) => (
                      <EventCard
                        key={event._id || event.id}
                        event={event}
                        index={index}
                        onView={openEventDetails}
                        onEdit={openEditModal}
                        onDelete={() =>
                          handleDeleteEvent(event)
                        }
                      />
                    ))}
                  </div>
                )}

              </section>
            </>
          )}

          {/* DISCOVER */}

          {activePage === "Discover" && (
            <Discover
              events={events}
              onEventClick={openEventDetails}
            />
          )}

          {/* MY EVENTS */}

          {activePage === "My Events" && (
            <MyEvents
              events={events}
              onCreateEvent={openCreateModal}
              onView={openEventDetails}
              onEdit={openEditModal}
              onDelete={handleDeleteEvent}
            />
          )}

          {/* TICKETS */}

          {activePage === "Tickets" && (
            <Tickets events={events} />
          )}

          {/* MY REGISTRATIONS */}

          {activePage === "My Registrations" && (
            <MyRegistrations />
          )}

          {/* COMMUNITY */}

          {activePage === "Community" && (
            <Community />
          )}

          {/* SETTINGS */}

          {activePage === "Settings" && (
            <Settings />
          )}

          {/* DSA ANALYTICS */}

          {activePage === "DSA Analytics" && (
            <DSAAnalytics />
          )}

        </div>
      </main>

      {/* CREATE / EDIT EVENT MODAL */}

      {showCreateModal && (
        <CreateEventModal
          onClose={closeCreateModal}
          onSubmit={
            editingEvent
              ? handleUpdateEvent
              : handleCreateEvent
          }
          initialData={editingEvent}
        />
      )}

      {/* EVENT DETAILS MODAL */}

      {selectedEvent && (
        <EventDetailsModal
          event={selectedEvent}
          onClose={closeDetailsModal}
          onEdit={openEditModal}
          onDelete={() =>
            handleDeleteEvent(selectedEvent)
          }
        />
      )}

    </div>
  );
}

// ==================================
// APPLICATION ROUTES
// ==================================

function App() {
  return (
    <Routes>

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route element={<ProtectedRoute />}>
        <Route
          path="/"
          element={<Dashboard />}
        />
      </Route>

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}

export default App;
