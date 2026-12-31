
const API_BASE_URL =
  (import.meta.env.VITE_API_URL || "https://eventflow-isfc.onrender.com/api").replace(/\/+$/, "");

const api = {
  // Common API request handler
  async request(endpoint, options = {}) {
    const token = localStorage.getItem("eventflow-token");

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        data.message || `Request failed with status ${response.status}`
      );
    }

    return data;
  },

  // Backend health
  checkHealth() {
    return this.request("/health");
  },

  // Authentication
  async register(userData) {
    const data = await this.request("/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    });

    if (data.token) {
      localStorage.setItem("eventflow-token", data.token);
    }

    return data;
  },

  async login(userData) {
    const data = await this.request("/auth/login", {
      method: "POST",
      body: JSON.stringify(userData),
    });

    if (data.token) {
      localStorage.setItem("eventflow-token", data.token);
    }

    return data;
  },

  logout() {
    localStorage.removeItem("eventflow-token");
    localStorage.removeItem("eventflow-user");
  },

  // Events
  getEvents() {
    return this.request("/events");
  },

  getEvent(id) {
    return this.request(`/events/${id}`);
  },

  createEvent(eventData) {
    return this.request("/events", {
      method: "POST",
      body: JSON.stringify(eventData),
    });
  },

  updateEvent(id, eventData) {
    return this.request(`/events/${id}`, {
      method: "PUT",
      body: JSON.stringify(eventData),
    });
  },

  deleteEvent(id) {
    return this.request(`/events/${id}`, {
      method: "DELETE",
    });
  },

  // User profile
  getProfile() {
    return this.request("/users/profile");
  },

  updateProfile(profileData) {
    return this.request("/users/profile", {
      method: "PUT",
      body: JSON.stringify(profileData),
    });
  },

  changePassword(passwordData) {
    return this.request("/users/change-password", {
      method: "PUT",
      body: JSON.stringify(passwordData),
    });
  },

  // Event registrations and tickets
  createRegistration(registrationData) {
    return this.request("/registrations", {
      method: "POST",
      body: JSON.stringify(registrationData),
    });
  },

  getMyRegistrations() {
    return this.request("/registrations/my-registrations");
  },

  cancelRegistration(registrationId) {
    return this.request(`/registrations/${registrationId}/cancel`, {
      method: "PATCH",
    });
  },

  // DSA Analytics
  getDSAAnalytics() {
    return this.request("/dsa/analytics");
  },
};

export default api;
