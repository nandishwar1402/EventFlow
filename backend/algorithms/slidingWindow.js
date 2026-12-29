// Sliding Window: Find the maximum registrations
// within any consecutive number of days.

function maxRegistrationsInWindow(registrations, windowSize) {
  if (
    !Array.isArray(registrations) ||
    windowSize <= 0 ||
    windowSize > registrations.length
  ) {
    return 0;
  }

  let currentSum = 0;

  for (let i = 0; i < windowSize; i++) {
    currentSum += registrations[i];
  }

  let maxSum = currentSum;

  for (let i = windowSize; i < registrations.length; i++) {
    currentSum += registrations[i];
    currentSum -= registrations[i - windowSize];

    maxSum = Math.max(maxSum, currentSum);
  }

  return maxSum;
}

// Two Pointers: Find two events whose combined
// registration count equals the target.

function findEventPair(events, target) {
  const sortedEvents = [...events].sort(
    (a, b) => a.attendees - b.attendees
  );

  let left = 0;
  let right = sortedEvents.length - 1;

  while (left < right) {
    const sum =
      sortedEvents[left].attendees +
      sortedEvents[right].attendees;

    if (sum === target) {
      return [sortedEvents[left], sortedEvents[right]];
    }

    if (sum < target) {
      left++;
    } else {
      right--;
    }
  }

  return null;
}

module.exports = {
  maxRegistrationsInWindow,
  findEventPair,
};