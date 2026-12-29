
import { motion } from "framer-motion";
import {
  CalendarDays,
  Ticket,
  Users,
  ArrowUpRight,
} from "lucide-react";

const statConfig = {
  "Total Events": {
    icon: CalendarDays,
    index: "01",
    description: "Experiences created",
  },
  "Total Registrations": {
    icon: Ticket,
    index: "02",
    description: "Total event bookings",
  },
  Participants: {
    icon: Users,
    index: "03",
    description: "People attending",
  },
};

export default function StatCard({ title, value }) {
  const config = statConfig[title] || statConfig["Total Events"];
  const Icon = config.icon;

  const formattedValue = Number(value || 0).toLocaleString("en-IN");

  return (
    <motion.article
      className="stat-card"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <div className="stat-card-top">
        <div className="stat-card-heading">
          <span className="stat-index">
            OVERVIEW / {config.index}
          </span>

          <h3 className="stat-title">{title}</h3>
        </div>

        <div className="stat-icon-box">
          <Icon size={21} strokeWidth={1.7} />
        </div>
      </div>

      <div className="stat-value-row">
        <span className="stat-value">{formattedValue}</span>

        <span className="stat-arrow">
          <ArrowUpRight size={18} />
        </span>
      </div>

      <div className="stat-card-bottom">
        <span className="stat-description">
          {config.description}
        </span>

        <span className="stat-live">
          <span className="live-dot" />
          LIVE
        </span>
      </div>
    </motion.article>
  );
}
