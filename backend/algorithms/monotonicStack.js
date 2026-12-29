// MONOTONIC STACK
// Find the next event with a higher attendee count.

function findNextPopularEvents(events) {
  const result = new Array(events.length).fill(null);
  const stack = [];

  for (let i = 0; i < events.length; i++) {
    while (
      stack.length > 0 &&
      events[i].attendees > events[stack[stack.length - 1]].attendees
    ) {
      const previousIndex = stack.pop();
      result[previousIndex] = events[i];
    }

    stack.push(i);
  }

  return result;
}

// QUEUE
// Process registration requests in FIFO order.

class RegistrationQueue {
  constructor() {
    this.items = [];
    this.front = 0;
  }

  enqueue(request) {
    this.items.push(request);
  }

  dequeue() {
    if (this.isEmpty()) {
      return null;
    }

    const request = this.items[this.front];
    this.front++;

    // Reset when all requests have been processed.
    if (this.front === this.items.length) {
      this.items = [];
      this.front = 0;
    }

    return request;
  }

  peek() {
    return this.isEmpty() ? null : this.items[this.front];
  }

  isEmpty() {
    return this.front === this.items.length;
  }

  size() {
    return this.items.length - this.front;
  }
}

module.exports = {
  findNextPopularEvents,
  RegistrationQueue,
};