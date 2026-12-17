import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";

const roles = ["Informatics Engineering Student", "Aspiring Web Developer", "Technology Enthusiast"];

export default function RotatingText({ ready }) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const line = useRef(null);
  const visible = useInView(line);

  useEffect(() => {
    if (!ready || reduced || !visible) return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex(current => (current + 1) % roles.length);
    }, 4100);
    return () => clearInterval(timer);
  }, [ready, reduced, visible]);

  return (
    <div ref={line} className="home-role">
      <AnimatePresence initial={false} mode="wait">
        <motion.span key={index} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }} transition={{ duration: reduced ? 0 : 0.26 }}>
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
