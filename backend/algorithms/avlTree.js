
class AVLNode {
  constructor(event) {
    this.event = event;
    this.left = this.right = null;
    this.height = 1;
  }
}

class EventAVLTree {
  h(n) { return n ? n.height : 0; }

  getHeight(n) { return this.h(n); }

  balance(n) {
    return this.h(n.left) - this.h(n.right);
  }

  getBalance(n) { return this.balance(n); }

  update(n) {
    n.height = 1 + Math.max(this.h(n.left), this.h(n.right));
  }

  updateHeight(n) { this.update(n); }

  rightRotate(y) {
    const x = y.left;
    y.left = x.right;
    x.right = y;
    this.update(y);
    this.update(x);
    return x;
  }

  leftRotate(x) {
    const y = x.right;
    x.right = y.left;
    y.left = x;
    this.update(x);
    this.update(y);
    return y;
  }

  insert(n, e) {
    if (!n) return new AVLNode(e);

    const a = e.attendees, b = n.event.attendees;
    const id = String(e._id), old = String(n.event._id);

    if (a < b || (a === b && id < old))
      n.left = this.insert(n.left, e);
    else if (a > b || (a === b && id > old))
      n.right = this.insert(n.right, e);
    else {
      n.event = e;
      return n;
    }

    this.update(n);
    const bf = this.balance(n);

    if (bf > 1) {
      if (this.balance(n.left) < 0)
        n.left = this.leftRotate(n.left);
      return this.rightRotate(n);
    }

    if (bf < -1) {
      if (this.balance(n.right) > 0)
        n.right = this.rightRotate(n.right);
      return this.leftRotate(n);
    }

    return n;
  }

  search(n, a, id) {
    if (!n) return null;
    const b = n.event.attendees, key = String(n.event._id);
    if (a === b && String(id) === key) return n.event;
    return (a < b || (a === b && String(id) < key))
      ? this.search(n.left, a, id)
      : this.search(n.right, a, id);
  }

  inOrder(n, result = []) {
    if (!n) return result;
    this.inOrder(n.left, result);
    result.push(n.event);
    return this.inOrder(n.right, result);
  }
}

module.exports = { AVLNode, EventAVLTree };
