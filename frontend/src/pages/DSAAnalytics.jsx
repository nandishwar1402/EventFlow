
import React, { useCallback, useEffect, useState } from "react";

import {
  CalendarDays,
  Users,
  Ticket,
  TrendingUp,
  RefreshCw,
  Activity,
  Database,
  Hash,
  GitBranch,
  Layers,
  ArrowUpDown,
  Network,
  Binary,
  Boxes,
  Clock,
  AlertCircle,
  CheckCircle2,
  BarChart3,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

import api from "../services/api";
import "./DSAAnalytics.css";

// ==================================
// ALGORITHM INFORMATION
// ==================================

const algorithmInfo = [
  {
    name: "Hashing",
    number: "01",
    complexity: "O(1) average lookup",
    description:
      "Uses a JavaScript Map to store events using their unique IDs. This enables fast event lookup.",
    icon: Hash,
    color: "purple",
  },
  {
    name: "Sliding Window",
    number: "02",
    complexity: "O(n)",
    description:
      "Examines consecutive booking days to identify the maximum number of bookings within a fixed three-day window.",
    icon: Clock,
    color: "purple",
  },
  {
    name: "Two Pointers",
    number: "03",
    complexity: "O(n log n)",
    description:
      "Sorts events by attendee count and uses two pointers to find a pair matching the target attendee total.",
    icon: ArrowUpDown,
    color: "blue",
  },
  {
    name: "Kadane's Algorithm",
    number: "04",
    complexity: "O(n)",
    description:
      "Finds the contiguous period with the maximum cumulative change in daily registrations.",
    icon: TrendingUp,
    color: "purple",
  },
  {
    name: "Linked List",
    number: "05",
    complexity: "O(1) insertion at head",
    description:
      "Maintains a linked list of recently created events, placing newer events at the beginning.",
    icon: GitBranch,
    color: "purple",
  },
  {
    name: "Stack",
    number: "06",
    complexity: "O(1) push and pop",
    description:
      "Uses Last In, First Out ordering to reverse the event sequence.",
    icon: Layers,
    color: "blue",
  },
  {
    name: "Monotonic Stack & Queue",
    number: "07",
    complexity: "O(n)",
    description:
      "Finds the next higher-attendance event in the input sequence and processes confirmed bookings in FIFO order.",
    icon: Network,
    color: "purple",
  },
  {
    name: "Binary Tree",
    number: "08",
    complexity: "O(n) traversal",
    description:
      "Builds a binary tree containing EventFlow's event category labels and traverses it level by level.",
    icon: Binary,
    color: "blue",
  },
  {
    name: "Binary Search Tree",
    number: "09",
    complexity: "O(log n) average search",
    description:
      "Organizes events by attendee count and returns them in sorted order through inorder traversal.",
    icon: GitBranch,
    color: "purple",
  },
  {
    name: "AVL Tree",
    number: "10",
    complexity: "O(log n) search",
    description:
      "Uses height-balanced binary search tree rotations to maintain a balanced event index.",
    icon: Boxes,
    color: "blue",
  },
  {
    name: "Heap",
    number: "11",
    complexity: "O(log n) insertion",
    description:
      "Uses a max heap to retrieve the most popular events based on attendee counts.",
    icon: BarChart3,
    color: "purple",
  },
];

// ==================================
// STAT CARD
// ==================================

function StatCard({ title, value, subtitle, icon: Icon }) {
  return (
    <div className="dsa-stat-card">
      <div className="dsa-stat-top">
        <span>{title}</span>

        <div className="dsa-stat-icon">
          <Icon size={19} />
        </div>
      </div>

      <h2>{value ?? 0}</h2>
      <p>{subtitle}</p>
    </div>
  );
}

// ==================================
// SECTION HEADING
// ==================================

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="dsa-section-heading">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

// ==================================
// ALGORITHM CARD
// ==================================

function AlgorithmCard({ algorithm, result }) {
  const Icon = algorithm.icon;

  return (
    <div className="dsa-algorithm-card">
      <div className="dsa-algorithm-top">
        <div className={`dsa-algorithm-icon ${algorithm.color}`}>
          <Icon size={20} />
        </div>

        <span className="dsa-algorithm-number">
          {algorithm.number}
        </span>
      </div>

      <h3>{algorithm.name}</h3>

      <p>{algorithm.description}</p>

      <div className="dsa-complexity">
        <span>COMPLEXITY</span>
        <strong>{algorithm.complexity}</strong>
      </div>

      {result && (
        <div className="dsa-result">
          <span>LIVE RESULT</span>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

// ==================================
// MAIN DSA ANALYTICS COMPONENT
// ==================================

export default function DSAAnalytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  // ==================================
  // FETCH AUTHENTICATED ANALYTICS
  // ==================================

  const fetchAnalytics = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      // api.js automatically attaches the login token.
      const result = await api.getDSAAnalytics();

      if (!result.success) {
        throw new Error(
          result.message || "Unable to load analytics."
        );
      }

      setAnalytics(result);
      setLastUpdated(new Date());

    } catch (err) {
      console.error("DSA analytics error:", err);

      setError(
        err.message ||
          "Unable to connect to the EventFlow analytics API."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // ==================================
  // INITIAL LOAD
  // ==================================

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  // ==================================
  // DERIVED DATA
  // ==================================

  const summary = analytics?.summary;
  const algorithms = analytics?.algorithms;

  const dailyBookings =
    algorithms?.slidingWindow?.dailyBookings || [];

  const popularEvents =
    algorithms?.heap?.topFivePopularEvents || [];

  const formattedDailyBookings = dailyBookings.map((item) => ({
    ...item,
    day: item.date?.slice(5) || item.date,
  }));

  const algorithmResults = [
    algorithms?.hashing,
    algorithms?.slidingWindow,
    algorithms?.slidingWindow,
    algorithms?.kadane,
    algorithms?.linkedList,
    algorithms?.stack,
    {
      monotonicStack: algorithms?.monotonicStack,
      queue: algorithms?.queue,
    },
    algorithms?.binaryTree,
    algorithms?.binarySearchTree,
    algorithms?.avlTree,
    algorithms?.heap,
  ];

  // ==================================
  // LOADING STATE
  // ==================================

  if (loading && !analytics) {
    return (
      <div className="dsa-loading">
        <div className="dsa-loader" />

        <h2>Preparing your analytics</h2>

        <p>
          Connecting to the EventFlow data engine...
        </p>
      </div>
    );
  }

  // ==================================
  // ERROR STATE
  // ==================================

  if (error && !analytics) {
    return (
      <div className="dsa-error">
        <AlertCircle size={35} />

        <h2>Analytics unavailable</h2>

        <p>{error}</p>

        <button onClick={fetchAnalytics}>
          <RefreshCw size={16} />
          Retry connection
        </button>
      </div>
    );
  }

  // ==================================
  // INVALID RESPONSE
  // ==================================

  if (!analytics || !summary || !algorithms) {
    return (
      <div className="dsa-error">
        <AlertCircle size={35} />

        <h2>Invalid analytics response</h2>

        <p>
          The server returned incomplete analytics data.
        </p>

        <button onClick={fetchAnalytics}>
          <RefreshCw size={16} />
          Try again
        </button>
      </div>
    );
  }

  // ==================================
  // DASHBOARD
  // ==================================

  return (
    <div className="dsa-dashboard">

      {/* PAGE HEADER */}

      <section className="dsa-page-header">
        <div>
          <div className="dsa-eyebrow">
            <Activity size={14} />
            EVENTFLOW INTELLIGENCE
          </div>

          <h1>
            Data <span>Analytics.</span>
          </h1>

          <p>
            A closer look at your events, registrations,
            and the algorithms powering EventFlow.
          </p>

          <div className="dsa-live-status">
            <span />
            LIVE DATABASE ANALYTICS
          </div>
        </div>

        <button
          className="dsa-refresh-button"
          onClick={fetchAnalytics}
          disabled={loading}
        >
          <RefreshCw
            size={16}
            className={loading ? "dsa-spinning" : ""}
          />

          {loading ? "Refreshing..." : "Refresh Data"}
        </button>
      </section>

      {/* INLINE ERROR */}

      {error && (
        <div className="dsa-inline-error">
          <AlertCircle size={16} />
          {error} Showing the last successfully loaded data.
        </div>
      )}

      {/* SUMMARY */}

      <section className="dsa-stats-grid">
        <StatCard
          title="Total Events"
          value={summary.totalEvents}
          subtitle="Events stored in database"
          icon={CalendarDays}
        />

        <StatCard
          title="Confirmed Bookings"
          value={summary.confirmedBookings}
          subtitle="Successful registrations"
          icon={Ticket}
        />

        <StatCard
          title="Tickets Booked"
          value={summary.totalTicketsBooked}
          subtitle="Total confirmed ticket quantity"
          icon={Users}
        />

        <StatCard
          title="Categories"
          value={summary.categories?.length || 0}
          subtitle="Category tree nodes"
          icon={Database}
        />
      </section>

      {/* CHARTS */}

      <section className="dsa-charts-section">
        <SectionHeading
          eyebrow="REGISTRATION INTELLIGENCE"
          title="Booking activity"
          description="Daily confirmed ticket quantities over the latest seven days."
        />

        <div className="dsa-charts-grid">

          {/* DAILY BOOKINGS */}

          <div className="dsa-chart-card">
            <div className="dsa-chart-heading">
              <div>
                <span>DAILY BOOKINGS</span>
                <h3>Registration trend</h3>
              </div>

              <TrendingUp size={20} />
            </div>

            <div className="dsa-chart">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={formattedDailyBookings}>
                  <defs>
                    <linearGradient
                      id="bookingGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#c5a8f5"
                        stopOpacity={0.35}
                      />

                      <stop
                        offset="95%"
                        stopColor="#c5a8f5"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.08)"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="day"
                    stroke="#96929f"
                    tickLine={false}
                    axisLine={false}
                  />

                  <YAxis
                    allowDecimals={false}
                    stroke="#96929f"
                    tickLine={false}
                    axisLine={false}
                  />

                  <Tooltip
                    contentStyle={{
                      background: "#191922",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: "10px",
                      color: "#f4f1f8",
                    }}
                  />

                  <Area
                    type="monotone"
                    dataKey="bookings"
                    stroke="#c5a8f5"
                    strokeWidth={2.5}
                    fill="url(#bookingGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <p className="dsa-chart-note">
              Maximum bookings in a three-day window:{" "}
              <strong>
                {algorithms.slidingWindow
                  ?.maxBookingsInThreeDayWindow ?? 0}
              </strong>
            </p>
          </div>

          {/* POPULAR EVENTS */}

          <div className="dsa-chart-card">
            <div className="dsa-chart-heading">
              <div>
                <span>EVENT POPULARITY</span>
                <h3>Top performing events</h3>
              </div>

              <BarChart3 size={20} />
            </div>

            {popularEvents.length > 0 ? (
              <div className="dsa-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={popularEvents}
                    layout="vertical"
                    margin={{
                      left: 15,
                      right: 15,
                    }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(255,255,255,0.08)"
                      horizontal={false}
                    />

                    <XAxis
                      type="number"
                      allowDecimals={false}
                      stroke="#96929f"
                      tickLine={false}
                      axisLine={false}
                    />

                    <YAxis
                      type="category"
                      dataKey="title"
                      width={115}
                      stroke="#96929f"
                      tickLine={false}
                      axisLine={false}
                    />

                    <Tooltip
                      contentStyle={{
                        background: "#191922",
                        border: "1px solid rgba(255,255,255,0.12)",
                        borderRadius: "10px",
                        color: "#f4f1f8",
                      }}
                    />

                    <Bar
                      dataKey="attendees"
                      fill="#c5a8f5"
                      radius={[0, 6, 6, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="dsa-empty">
                No popularity data available.
              </p>
            )}

            <p className="dsa-chart-note">
              Ranked using the EventFlow max heap.
            </p>
          </div>
        </div>
      </section>

      {/* ALGORITHM EXPLORER */}

      <section className="dsa-algorithms-section">
        <SectionHeading
          eyebrow="THE ENGINE"
          title="DSA Algorithm Explorer"
          description="Explore the data structures and algorithms used by EventFlow."
        />

        <div className="dsa-algorithm-grid">
          {algorithmInfo.map((algorithm, index) => (
            <AlgorithmCard
              key={algorithm.number}
              algorithm={algorithm}
              result={algorithmResults[index]}
            />
          ))}
        </div>
      </section>

      {/* CATEGORY TREE */}

      <section className="dsa-category-section">
        <SectionHeading
          eyebrow="TREE STRUCTURE"
          title="Event category hierarchy"
          description="Level-order traversal of the current category tree."
        />

        <div className="dsa-category-card">
          <div className="dsa-tree-root">
            {algorithms.binaryTree?.levelOrder?.[0] || "Events"}
          </div>

          <div className="dsa-tree-children">
            {(algorithms.binaryTree?.levelOrder || [])
              .slice(1)
              .map((category, index) => (
                <div
                  className="dsa-tree-node"
                  key={`${category}-${index}`}
                >
                  {category}
                </div>
              ))}
          </div>

          <div className="dsa-tree-footer">
            <span>
              Total nodes:{" "}
              <strong>
                {algorithms.binaryTree?.totalNodes ?? 0}
              </strong>
            </span>

            <span>
              Tree height:{" "}
              <strong>
                {algorithms.binaryTree?.height ?? 0}
              </strong>
            </span>
          </div>
        </div>
      </section>

      {/* DATABASE STATUS */}

      <section className="dsa-database-footer">
        <div className="dsa-database-icon">
          <Database size={21} />
        </div>

        <div>
          <h3>MongoDB connection</h3>

          <p>
            Analytics generated from your EventFlow backend.
          </p>
        </div>

        <div className="dsa-database-connected">
          <CheckCircle2 size={16} />
          Connected
        </div>
      </section>

      {/* LAST UPDATED */}

      <div className="dsa-last-updated">
        Last updated:{" "}
        {lastUpdated
          ? lastUpdated.toLocaleTimeString()
          : "Not available"}
      </div>

    </div>
  );
}
