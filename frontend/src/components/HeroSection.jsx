
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

export default function HeroSection({ onCreateEvent }) {
  return (
    <motion.section
      className="hero-section chrome-hero"
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <div className="hero-background" />
      <div className="hero-grain" />
      <div className="hero-chrome-orb" />

      <div className="hero-top-label">
        <span>EVENTFLOW / EXPERIENCE 001</span>
        <span>DISCOVER WHAT MOVES YOU</span>
      </div>

      <div className="hero-content">
        <p className="hero-eyebrow">
          <Sparkles size={14} />
          YOUR WORLD. YOUR PEOPLE. YOUR MOMENTS.
        </p>

        <div className="hero-title-wrap">
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{
              delay: 0.4,
              duration: 1,
              ease: [0.76, 0, 0.24, 1],
            }}
          >
            Make room for
            <br />
            <span className="chrome-headline">
              the extraordinary.
            </span>
          </motion.h1>
        </div>

        <p className="hero-description">
          Discover experiences worth remembering.
          Find events. Meet people. Make moments.
        </p>

        <motion.a
          href="#events"
          className="hero-button chrome-hero-button"
          whileHover={{ y: -3, scale: 1.025 }}
          whileTap={{ scale: 0.97 }}
        >
          Explore experiences
          <ArrowUpRight size={17} />
        </motion.a>
      </div>

      <div className="hero-bottom">
        <span>01 — THE EXPERIENCE BEGINS</span>
        <span>SCROLL TO DISCOVER ↓</span>
      </div>

      <motion.div
        className="hero-line"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1, duration: 1.2 }}
      />
    </motion.section>
  );
}
