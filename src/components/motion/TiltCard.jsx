import { motion, useReducedMotion } from "motion/react";
import useCardTilt from "./useCardTilt";
import "./TiltCard.css";

function updateLight(card, x, y) {
  card.dataset.tracking = "true";
  card.style.setProperty("--cx", (x + 0.5) * 100 + "%");
  card.style.setProperty("--cy", (y + 0.5) * 100 + "%");
  card.style.setProperty("--dx", -x * 10 + "px");
  card.style.setProperty("--dy", -y * 10 + "px");
}

function TiltCard({ children, className, onClick, ...props }) {
  const reduced = useReducedMotion();
  // useCardTilt normalizes the pointer to [-0.5, 0.5] on each axis.
  const { motionProps } = useCardTilt({ maxTilt: 10, maxLift: 5, onPosition: updateLight });

  function reset(event) {
    delete event.currentTarget.dataset.tracking;
    motionProps.onPointerLeave();
  }

  return (
    <motion.button
      className={`tilt-card ${className}`}
      {...props}
      style={{ transformPerspective: 1000, ...motionProps.style }}
      onPointerMove={(event) => {
        if (window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 721px) and (prefers-reduced-motion: no-preference)").matches) {
          motionProps.onPointerMove(event);
        }
      }}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onBlur={reset}
      onClick={(event) => {
        reset(event);
        onClick(event);
      }}
      whileTap={reduced ? undefined : { scale: 0.985 }}
    >
      {children}
      <span className="tilt-card__shine" aria-hidden="true" />
    </motion.button>
  );
}

export default TiltCard;
