class EventMaxHeap {
  constructor() {
    this.heap = [];
  }

  // Swap two elements
  swap(i, j) {
    [this.heap[i], this.heap[j]] = [
      this.heap[j],
      this.heap[i],
    ];
  }

  // Insert event
  insert(event) {
    this.heap.push(event);
    this.heapifyUp(this.heap.length - 1);
  }

  // Restore heap property upward
  heapifyUp(index) {
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);

      if (
        this.heap[parent].attendees >=
        this.heap[index].attendees
      ) {
        break;
      }

      this.swap(parent, index);
      index = parent;
    }
  }

  // Get most popular event
  peek() {
    return this.heap.length > 0
      ? this.heap[0]
      : null;
  }

  // Remove most popular event
  extractMax() {
    if (this.heap.length === 0) {
      return null;
    }

    if (this.heap.length === 1) {
      return this.heap.pop();
    }

    const max = this.heap[0];

    this.heap[0] = this.heap.pop();
    this.heapifyDown(0);

    return max;
  }

  // Restore heap property downward
  heapifyDown(index) {
    const size = this.heap.length;

    while (true) {
      let largest = index;
      const left = 2 * index + 1;
      const right = 2 * index + 2;

      if (
        left < size &&
        this.heap[left].attendees >
          this.heap[largest].attendees
      ) {
        largest = left;
      }

      if (
        right < size &&
        this.heap[right].attendees >
          this.heap[largest].attendees
      ) {
        largest = right;
      }

      if (largest === index) break;

      this.swap(index, largest);
      index = largest;
    }
  }

  size() {
    return this.heap.length;
  }

  isEmpty() {
    return this.heap.length === 0;
  }
}

module.exports = EventMaxHeap;