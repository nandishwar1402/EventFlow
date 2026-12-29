class Node {
  constructor(event) {
    this.event = event;
    this.next = null;
  }
}

class RecentEventsList {
  constructor(limit = 10) {
    this.head = null;
    this.size = 0;
    this.limit = limit;
  }

  addEvent(event) {
    if (!event || !event._id) {
      throw new Error("Valid event is required");
    }

    // Remove duplicate event if already present.
    this.removeEvent(event._id);

    const newNode = new Node(event);

    newNode.next = this.head;
    this.head = newNode;
    this.size++;

    // Maintain the maximum list size.
    if (this.size > this.limit) {
      this.removeLast();
    }
  }

  removeEvent(eventId) {
    if (!this.head) return false;

    if (String(this.head.event._id) === String(eventId)) {
      this.head = this.head.next;
      this.size--;
      return true;
    }

    let current = this.head;

    while (current.next) {
      if (String(current.next.event._id) === String(eventId)) {
        current.next = current.next.next;
        this.size--;
        return true;
      }

      current = current.next;
    }

    return false;
  }

  removeLast() {
    if (!this.head) return;

    if (!this.head.next) {
      this.head = null;
      this.size = 0;
      return;
    }

    let current = this.head;

    while (current.next.next) {
      current = current.next;
    }

    current.next = null;
    this.size--;
  }

  getRecentEvents() {
    const events = [];
    let current = this.head;

    while (current) {
      events.push(current.event);
      current = current.next;
    }

    return events;
  }

  getSize() {
    return this.size;
  }
}

module.exports = RecentEventsList;