class EventHashing {
  constructor() {
    this.eventMap = new Map();
  }

  addEvent(event) {
    if (!event || !event._id) {
      throw new Error("Valid event with ID is required");
    }

    this.eventMap.set(String(event._id), event);
    return event;
  }

  findEvent(eventId) {
    return this.eventMap.get(String(eventId)) || null;
  }

  removeEvent(eventId) {
    return this.eventMap.delete(String(eventId));
  }

  getAllEvents() {
    return Array.from(this.eventMap.values());
  }

  getEventCount() {
    return this.eventMap.size;
  }
}

module.exports = EventHashing;