import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import "./WelcomeIntro.css";

const INTRO_DURATION = 3600;
const EXIT_DURATION = 650;

function WelcomeIntro({ onComplete }) {
  const [isLeaving, setIsLeaving] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const exitTimer = window.setTimeout(
      () => setIsLeaving(true),
      reducedMotion ? 100 : INTRO_DURATION,
    );
    return () => window.clearTimeout(exitTimer);
  }, [reducedMotion]);

  useEffect(() => {
    if (!isLeaving) return undefined;
    const completeTimer = window.setTimeout(onComplete, reducedMotion ? 1 : EXIT_DURATION);
    return () => window.clearTimeout(completeTimer);
  }, [isLeaving, onComplete, reducedMotion]);

  return (
    <AnimatePresence>
      {!isLeaving && (
        <motion.section
          className="welcome-intro"
          aria-label="Welcome to my portfolio"
          aria-live="polite"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.015 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.65, ease: "easeInOut" }}
        >
          <div className="welcome-intro__glow welcome-intro__glow--burgundy" aria-hidden="true" />
          <div className="welcome-intro__glow welcome-intro__glow--champagne" aria-hidden="true" />

          <motion.div
            className="welcome-intro__content"
            initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.9, delay: reducedMotion ? 0 : 0.15, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <motion.p
              className="welcome-intro__eyebrow"
              initial={reducedMotion ? false : { opacity: 0, letterSpacing: "0.55em" }}
              animate={{ opacity: 1, letterSpacing: "0.32em" }}
              transition={{ duration: reducedMotion ? 0 : 0.85, delay: reducedMotion ? 0 : 0.25 }}
            >
              WELCOME TO MY PORTFOLIO
            </motion.p>
            <motion.h1
              className="welcome-intro__name"
              initial={reducedMotion ? false : { opacity: 0, clipPath: "inset(0 100% 0 0)", y: 12 }}
              animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)", y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 1.1, delay: reducedMotion ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              RASYA
            </motion.h1>
            <motion.p
              className="welcome-intro__role"
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.7, delay: reducedMotion ? 0 : 0.95 }}
            >
              <span>INFORMATICS ENGINEERING STUDENT</span>
              <span>INDRAMAYU STATE POLYTECHNIC</span>
            </motion.p>
            <motion.p
              className="welcome-intro__tagline"
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.7, delay: reducedMotion ? 0 : 1.15 }}
            >
              Building ideas into digital experiences.
            </motion.p>
          </motion.div>

          <div className="welcome-intro__footer">
            <div className="welcome-intro__progress" role="progressbar" aria-label="Intro progress" aria-valuemin="0" aria-valuemax="100">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: reducedMotion ? 0 : 3.6, ease: "linear" }}
              />
            </div>
            <button className="welcome-intro__skip" type="button" onClick={() => setIsLeaving(true)}>
              Skip Intro <span aria-hidden="true">↗</span>
            </button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}

export default WelcomeIntro;
