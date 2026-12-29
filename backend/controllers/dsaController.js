
const Event = require("../models/Event");
const Registration = require("../models/Registration");

// Import DSA modules
const EventHashing = require("../algorithms/hashing");

const {
  maxRegistrationsInWindow,
  findEventPair,
} = require("../algorithms/slidingWindow");

const maxRegistrationGrowth = require("../algorithms/kadane");

const RecentEventsList = require("../algorithms/linkedList");
const NavigationStack = require("../algorithms/stack");

const {
  findNextPopularEvents,
  RegistrationQueue,
} = require("../algorithms/monotonicStack");

const {
  EventCategoryTree,
} = require("../algorithms/binaryTree");

const EventBST = require("../algorithms/binarySearchTree");

const {
  EventAVLTree,
} = require("../algorithms/avlTree");

const EventMaxHeap = require("../algorithms/heap");

// GET DSA ANALYTICS
const getDSAAnalytics = async (req, res) => {
  try {
    // Fetch actual MongoDB records
    const events = await Event.find()
      .sort({ date: 1 })
      .lean();

    const registrations = await Registration.find({
      bookingStatus: "Confirmed",
    })
      .sort({ bookingDate: 1 })
      .lean();

    const eventCount = events.length;

    const totalTicketsBooked = registrations.reduce(
      (total, registration) => total + registration.quantity,
      0
    );

    // --------------------------------
    // 1. HASHING
    // --------------------------------

    const hashing = new EventHashing();

    events.forEach(event => hashing.addEvent(event));

    const sampleEvent = events.length
      ? hashing.findEvent(events[0]._id)
      : null;

    // --------------------------------
    // 2. SLIDING WINDOW
    // --------------------------------

    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    const dailyBookings = [];

    for (let i = 6; i >= 0; i--) {
      const day = new Date(today);
      day.setUTCDate(day.getUTCDate() - i);

      const nextDay = new Date(day);
      nextDay.setUTCDate(nextDay.getUTCDate() + 1);

      const quantity = registrations
        .filter(registration => {
          const bookingDate = new Date(registration.bookingDate);

          return bookingDate >= day && bookingDate < nextDay;
        })
        .reduce(
          (total, registration) => total + registration.quantity,
          0
        );

      dailyBookings.push({
        date: day.toISOString().slice(0, 10),
        bookings: quantity,
      });
    }

    const dailyValues = dailyBookings.map(day => day.bookings);

    const maxThreeDayBookings = maxRegistrationsInWindow(
      dailyValues,
      3
    );

    const sortedEvents = [...events].sort(
      (a, b) => a.attendees - b.attendees
    );

    const pairTarget = sortedEvents.length >= 2
      ? sortedEvents[0].attendees +
        sortedEvents[sortedEvents.length - 1].attendees
      : null;

    const eventPair = pairTarget !== null
      ? findEventPair(sortedEvents, pairTarget)
      : null;

    // --------------------------------
    // 3. KADANE'S ALGORITHM
    // --------------------------------

    const dailyChanges = dailyValues.map((value, index) => {
      if (index === 0) return value;

      return value - dailyValues[index - 1];
    });

    const growthAnalysis = maxRegistrationGrowth(dailyChanges);

    // --------------------------------
    // 4. LINKED LIST
    // --------------------------------

    const recentEvents = new RecentEventsList(5);

    [...events]
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
      .forEach(event => recentEvents.addEvent(event));

    // --------------------------------
    // 5. STACK
    // --------------------------------

    const navigationHistory = new NavigationStack();

    events.forEach(event => {
      navigationHistory.push(event.title);
    });

    const reverseEventOrder = [];

    while (!navigationHistory.isEmpty()) {
      reverseEventOrder.push(navigationHistory.pop());
    }

    // --------------------------------
    // 6. MONOTONIC STACK AND QUEUE
    // --------------------------------

    const nextPopular = findNextPopularEvents(events);

    const nextPopularEvents = events.map((event, index) => ({
      event: event.title,
      nextMorePopularEvent: nextPopular[index]?.title || null,
    }));

    const registrationQueue = new RegistrationQueue();

    registrations.forEach(registration => {
      registrationQueue.enqueue({
        bookingReference: registration.bookingReference,
        quantity: registration.quantity,
      });
    });

    const bookingOrder = [];

    while (!registrationQueue.isEmpty()) {
      bookingOrder.push(registrationQueue.dequeue());
    }

    // --------------------------------
    // 7. BINARY TREE
    // --------------------------------

    const categoryTree = new EventCategoryTree();

    [
      "Events",
      "Music",
      "Technology",
      "Art",
      "Education",
      "Sports",
      "Other",
    ].forEach(category => categoryTree.insert(category));

    // --------------------------------
    // 8. BINARY SEARCH TREE
    // --------------------------------

    const bst = new EventBST();

    events.forEach(event => bst.insert(event));

    const bstSortedEvents = bst.inOrder().map(event => ({
      title: event.title,
      attendees: event.attendees,
    }));

    // --------------------------------
    // 9. AVL TREE
    // --------------------------------

    const avl = new EventAVLTree();

    let avlRoot = null;

    events.forEach(event => {
      avlRoot = avl.insert(avlRoot, event);
    });

    const avlSortedEvents = avl.inOrder(avlRoot).map(event => ({
      title: event.title,
      attendees: event.attendees,
    }));

    // --------------------------------
    // 10. MAX HEAP
    // --------------------------------

    const popularityHeap = new EventMaxHeap();

    events.forEach(event => popularityHeap.insert(event));

    const topPopularEvents = [];

    while (
      !popularityHeap.isEmpty() &&
      topPopularEvents.length < 5
    ) {
      const event = popularityHeap.extractMax();

      topPopularEvents.push({
        title: event.title,
        attendees: event.attendees,
      });
    }

    // --------------------------------
    // RESPONSE
    // --------------------------------

    return res.status(200).json({
      success: true,
      message: "EventFlow DSA analytics generated successfully",

      summary: {
        totalEvents: eventCount,
        confirmedBookings: registrations.length,
        totalTicketsBooked,
        categories: categoryTree.levelOrder(),
      },

      algorithms: {
        hashing: {
          eventCount: hashing.getEventCount(),
          sampleLookup: sampleEvent
            ? sampleEvent.title
            : null,
        },

        slidingWindow: {
          dailyBookings,
          maxBookingsInThreeDayWindow: maxThreeDayBookings,
          twoPointerTarget: pairTarget,
          matchingEventPair: eventPair
            ? eventPair.map(event => event.title)
            : null,
        },

        kadane: {
          dailyChanges,
          maximumGrowthPeriod: growthAnalysis,
        },

        linkedList: {
          recentlyCreatedEvents: recentEvents
            .getRecentEvents()
            .map(event => event.title),
        },

        stack: {
          reverseEventOrder,
        },

        monotonicStack: {
          nextPopularEvents,
        },

        queue: {
          confirmedBookingProcessingOrder: bookingOrder,
        },

        binaryTree: {
          levelOrder: categoryTree.levelOrder(),
          totalNodes: categoryTree.countNodes(),
          height: categoryTree.height(),
        },

        binarySearchTree: {
          sortedEvents: bstSortedEvents,
        },

        avlTree: {
          sortedEvents: avlSortedEvents,
          height: avl.getHeight(avlRoot),
        },

        heap: {
          topFivePopularEvents: topPopularEvents,
        },
      },
    });

  } catch (error) {
    console.error("DSA Analytics Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to generate DSA analytics",
      error: error.message,
    });
  }
};

module.exports = {
  getDSAAnalytics,
};
