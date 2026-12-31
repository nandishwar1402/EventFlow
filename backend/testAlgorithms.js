
const assert = require("assert");

// Import all 10 DSA modules
const EventHashing = require("./algorithms/hashing");

const {
  maxRegistrationsInWindow,
  findEventPair,
} = require("./algorithms/slidingWindow");

const maxRegistrationGrowth = require("./algorithms/kadane");

const RecentEventsList = require("./algorithms/linkedList");

const NavigationStack = require("./algorithms/stack");

const {
  findNextPopularEvents,
  RegistrationQueue,
} = require("./algorithms/monotonicStack");

const {
  EventCategoryTree,
} = require("./algorithms/binaryTree");

const EventBST = require("./algorithms/binarySearchTree");

const {
  EventAVLTree,
} = require("./algorithms/avlTree");

const EventMaxHeap = require("./algorithms/heap");

// Sample EventFlow events
const events = [
  { _id: "E1", title: "Tech Summit", attendees: 20 },
  { _id: "E2", title: "Music Festival", attendees: 50 },
  { _id: "E3", title: "Art Exhibition", attendees: 30 },
  { _id: "E4", title: "AI Conference", attendees: 80 },
];

console.log("\n========== EVENTFLOW DSA TESTS ==========\n");

// 1. Hashing
const hashing = new EventHashing();
hashing.addEvent(events[0]);
assert.strictEqual(hashing.findEvent("E1").title, "Tech Summit");
console.log("1. Hashing: PASSED");

// 2. Sliding Window
assert.strictEqual(
  maxRegistrationsInWindow([10, 20, 30, 40], 2),
  70
);
console.log("2. Sliding Window: PASSED");

// 2. Two Pointers
assert.strictEqual(
  findEventPair(events, 100).length,
  2
);
console.log("   Two Pointers: PASSED");

// 3. Kadane
assert.strictEqual(
  maxRegistrationGrowth([2, -1, 3, 4, -2, 5]).maxGrowth,
  11
);
console.log("3. Kadane: PASSED");

// 4. Linked List
const recent = new RecentEventsList();
recent.addEvent(events[0]);
recent.addEvent(events[1]);
assert.strictEqual(recent.getRecentEvents()[0].title, "Music Festival");
console.log("4. Linked List: PASSED");

// 5. Stack
const history = new NavigationStack();
history.push("Dashboard");
history.push("Discover");
assert.strictEqual(history.pop(), "Discover");
console.log("5. Stack: PASSED");

// 6. Monotonic Stack
const nextPopular = findNextPopularEvents(events);
assert.strictEqual(nextPopular[0].title, "Music Festival");
console.log("6. Monotonic Stack: PASSED");

// 6. Queue
const queue = new RegistrationQueue();
queue.enqueue("Booking 1");
queue.enqueue("Booking 2");
assert.strictEqual(queue.dequeue(), "Booking 1");
console.log("   Queue: PASSED");

// 7. Binary Tree
const tree = new EventCategoryTree();
tree.insert("Events");
tree.insert("Music");
tree.insert("Technology");
assert.strictEqual(tree.countNodes(), 3);
console.log("7. Binary Tree: PASSED");

// 8. Binary Search Tree
const bst = new EventBST();
events.forEach(event => bst.insert(event));
assert.strictEqual(bst.search(80).title, "AI Conference");
console.log("8. Binary Search Tree: PASSED");

// 9. AVL Tree
const avl = new EventAVLTree();
let root = null;

events.forEach(event => {
  root = avl.insert(root, event);
});

assert.strictEqual(
  avl.search(root, 80, "E4").title,
  "AI Conference"
);
assert.strictEqual(avl.getHeight(root), 3);
assert.ok(Math.abs(avl.getBalance(root)) <= 1);
console.log("9. AVL Tree: PASSED");

// 10. Max Heap
const heap = new EventMaxHeap();
events.forEach(event => heap.insert(event));

assert.strictEqual(heap.peek().title, "AI Conference");
console.log("10. Heap: PASSED");

console.log("\n========== ALL TESTS PASSED ==========\n");
