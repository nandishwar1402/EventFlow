class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class EventCategoryTree {
  constructor() {
    this.root = null;
  }

  // Insert a category into the tree
  insert(value) {
    const newNode = new TreeNode(value);

    if (!this.root) {
      this.root = newNode;
      return;
    }

    const queue = [this.root];

    while (queue.length > 0) {
      const current = queue.shift();

      if (!current.left) {
        current.left = newNode;
        return;
      }

      queue.push(current.left);

      if (!current.right) {
        current.right = newNode;
        return;
      }

      queue.push(current.right);
    }
  }

  // Breadth First Search traversal
  levelOrder() {
    if (!this.root) return [];

    const result = [];
    const queue = [this.root];

    while (queue.length > 0) {
      const current = queue.shift();

      result.push(current.value);

      if (current.left) queue.push(current.left);
      if (current.right) queue.push(current.right);
    }

    return result;
  }

  // Count all nodes
  countNodes(node = this.root) {
    if (!node) return 0;

    return (
      1 +
      this.countNodes(node.left) +
      this.countNodes(node.right)
    );
  }

  // Calculate tree height
  height(node = this.root) {
    if (!node) return 0;

    return (
      1 +
      Math.max(
        this.height(node.left),
        this.height(node.right)
      )
    );
  }
}   

module.exports = {
  TreeNode,
  EventCategoryTree,
};