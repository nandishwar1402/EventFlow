class BSTNode {
  constructor(event) {
    this.event = event;
    this.left = null;
    this.right = null;
  }
}

class EventBST {
  constructor() {
    this.root = null;
  }

  // Insert event based on attendee count
  insert(event) {
    const newNode = new BSTNode(event);

    if (!this.root) {
      this.root = newNode;
      return;
    }

    let current = this.root;

    while (true) {
      if (event.attendees < current.event.attendees) {
        if (!current.left) {
          current.left = newNode;
          return;
        }

        current = current.left;
      } else {
        if (!current.right) {
          current.right = newNode;
          return;
        }

        current = current.right;
      }
    }
  }

  // Search for an event by attendee count
  search(attendees) {
    let current = this.root;

    while (current) {
      if (current.event.attendees === attendees) {
        return current.event;
      }

      if (attendees < current.event.attendees) {
        current = current.left;
      } else {
        current = current.right;
      }
    }

    return null;
  }

  // Return events sorted by attendee count
  inOrder(node = this.root, result = []) {
    if (!node) return result;

    this.inOrder(node.left, result);
    result.push(node.event);
    this.inOrder(node.right, result);

    return result;
  }
}

module.exports = EventBST;