class NavigationStack {
  constructor() {
    this.items = [];
  }

  // Add a visited page
  push(page) {
    this.items.push(page);
  }

  // Remove the most recently visited page
  pop() {
    if (this.isEmpty()) {
      return null;
    }

    return this.items.pop();
  }

  // View the current page
  peek() {
    if (this.isEmpty()) {
      return null;
    }

    return this.items[this.items.length - 1];
  }

  // Check whether stack is empty
  isEmpty() {
    return this.items.length === 0;
  }

  // Get complete navigation history
  getHistory() {
    return [...this.items].reverse();
  }

  // Get stack size
  size() {
    return this.items.length;
  }

  // Clear history
  clear() {
    this.items = [];
  }
}

module.exports = NavigationStack;