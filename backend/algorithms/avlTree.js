class AVLNode {
  constructor(event) {
    this.event = event;
    this.left = null;
    this.right = null;
    this.height = 1;
  }
}

class EventAVLTree {
  getHeight(node) {
    return node ? node.height : 0;
  }

  getBalance(node) {
    if (!node) return 0;

    return (
      this.getHeight(node.left) -
      this.getHeight(node.right)
    );
  }

  updateHeight(node) {
    node.height =
      1 +
      Math.max(
        this.getHeight(node.left),
        this.getHeight(node.right)
      );
  }

  // Right rotation
  rightRotate(y) {
    const x = y.left;
    const temp = x.right;

    x.right = y;
    y.left = temp;

    this.updateHeight(y);
    this.updateHeight(x);

    return x;
  }

  // Left rotation
  leftRotate(x) {
    const y = x.right;
    const temp = y.left;

    y.left = x;
    x.right = temp;

    this.updateHeight(x);
    this.updateHeight(y);

    return y;
  }

  // Insert event
  insert(node, event) {
    if (!node) {
      return new AVLNode(event);
    }

    if (event.attendees < node.event.attendees) {
      node.left = this.insert(node.left, event);
    } else if (event.attendees > node.event.attendees) {
      node.right = this.insert(node.right, event);
    } else {
      // Use event ID as a tie-breaker.
      const newId = String(event._id);
      const currentId = String(node.event._id);

      if (newId < currentId) {
        node.left = this.insert(node.left, event);
      } else if (newId > currentId) {
        node.right = this.insert(node.right, event);
      } else {
        node.event = event;
        return node;
      }
    }

    this.updateHeight(node);

    const balance = this.getBalance(node);

    // Left Left
    if (balance > 1 &&
        event.attendees < node.left.event.attendees) {
      return this.rightRotate(node);
    }

    // Right Right
    if (balance < -1 &&
        event.attendees > node.right.event.attendees) {
      return this.leftRotate(node);
    }

    // Left Right
    if (balance > 1 &&
        event.attendees > node.left.event.attendees) {
      node.left = this.leftRotate(node.left);
      return this.rightRotate(node);
    }

    // Right Left
    if (balance < -1 &&
        event.attendees < node.right.event.attendees) {
      node.right = this.rightRotate(node.right);
      return this.leftRotate(node);
    }

    return node;
  }

  // Search by attendee count and event ID
  search(node, attendees, eventId) {
    if (!node) return null;

    const currentAttendees = node.event.attendees;
    const currentId = String(node.event._id);
    const targetId = String(eventId);

    if (
      currentAttendees === attendees &&
      currentId === targetId
    ) {
      return node.event;
    }

    if (
      attendees < currentAttendees ||
      (attendees === currentAttendees && targetId < currentId)
    ) {
      return this.search(node.left, attendees, eventId);
    }

    return this.search(node.right, attendees, eventId);
  }

  // In-order traversal
  inOrder(node, result = []) {
    if (!node) return result;

    this.inOrder(node.left, result);
    result.push(node.event);
    this.inOrder(node.right, result);

    return result;
  }
}

module.exports = {
  AVLNode,
  EventAVLTree,
};