// Kadane's Algorithm
// Finds the consecutive days with the maximum
// increase in event registrations.

function maxRegistrationGrowth(dailyRegistrations) {
  if (
    !Array.isArray(dailyRegistrations) ||
    dailyRegistrations.length === 0
  ) {
    return {
      maxGrowth: 0,
      startDay: -1,
      endDay: -1,
    };
  }

  let currentSum = dailyRegistrations[0];
  let maxSum = dailyRegistrations[0];

  let start = 0;
  let bestStart = 0;
  let bestEnd = 0;

  for (let i = 1; i < dailyRegistrations.length; i++) {
    if (dailyRegistrations[i] > currentSum + dailyRegistrations[i]) {
      currentSum = dailyRegistrations[i];
      start = i;
    } else {
      currentSum += dailyRegistrations[i];
    }

    if (currentSum > maxSum) {
      maxSum = currentSum;
      bestStart = start;
      bestEnd = i;
    }
  }

  return {
    maxGrowth: maxSum,
    startDay: bestStart,
    endDay: bestEnd,
  };
}

module.exports = maxRegistrationGrowth;