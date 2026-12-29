
import { useEffect } from "react";
import { motion } from "framer-motion";

export default function BrandIntro({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete?.();
    }, 3800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="brand-intro"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.025,
        filter: "blur(8px)"
      }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* Top branding */}
      <motion.div
        className="intro-top"
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
      >
        <span>EVENTFLOW</span>
        <span className="intro-registration">®</span>
      </motion.div>

      {/* Main brand reveal */}
      <div className="intro-center">
        <motion.p
          className="intro-overline"
          initial={{ opacity: 0, y: 15, letterSpacing: "5px" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "3px" }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          AN EXPERIENCE IN MOTION
        </motion.p>

        <div className="intro-word-wrap">
          <motion.h1
            initial={{
              y: "110%",
              opacity: 0,
              filter: "blur(12px)"
            }}
            animate={{
              y: 0,
              opacity: 1,
              filter: "blur(0px)"
            }}
            transition={{
              delay: 0.7,
              duration: 1.1,
              ease: [0.22, 1, 0.36, 1]
            }}
          >
            EVENTFLOW
          </motion.h1>
        </div>

        <motion.div
          className="intro-line"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{
            delay: 1.35,
            duration: 1,
            ease: "easeInOut"
          }}
        />

        <motion.p
          className="intro-tagline"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.65, duration: 0.8 }}
        >
          WHERE MOMENTS BECOME MEMORIES.
        </motion.p>
      </div>

      {/* Bottom information */}
      <motion.div
        className="intro-bottom"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <span>INDEPENDENT EXPERIENCES</span>

        <span className="intro-bottom-center">
          DISCOVER · CONNECT · EXPERIENCE
        </span>

        <span>EST. 2026</span>
      </motion.div>

      {/* Background decorative line */}
      <motion.div
        className="intro-background-line"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.3, duration: 2 }}
      />
    </motion.div>
  );
}
