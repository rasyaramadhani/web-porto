import { useMotionValue, useReducedMotion, useSpring } from "motion/react";

const springOptions = {
  stiffness: 220,
  damping: 24,
  mass: 0.45,
};

function useCardTilt({ maxTilt = 7, maxLift = 5, onPosition } = {}) {
  const reducedMotion = useReducedMotion();
  const rotateXValue = useMotionValue(0);
  const rotateYValue = useMotionValue(0);
  const yValue = useMotionValue(0);
  const rotateX = useSpring(rotateXValue, springOptions);
  const rotateY = useSpring(rotateYValue, springOptions);
  const y = useSpring(yValue, springOptions);

  function handlePointerMove(event) {
    if (reducedMotion || event.pointerType === "touch") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const relativeX = Math.max(-0.5, Math.min(0.5, (event.clientX - bounds.left) / bounds.width - 0.5));
    const relativeY = Math.max(-0.5, Math.min(0.5, (event.clientY - bounds.top) / bounds.height - 0.5));
    onPosition?.(event.currentTarget, relativeX, relativeY);

    rotateXValue.set(relativeY * -maxTilt);
    rotateYValue.set(relativeX * maxTilt);
    yValue.set(-maxLift);
  }

  function resetTilt() {
    rotateXValue.set(0);
    rotateYValue.set(0);
    yValue.set(0);
  }

  return {
    motionProps: {
      style: reducedMotion ? undefined : { rotateX, rotateY, y },
      onPointerMove: handlePointerMove,
      onPointerLeave: resetTilt,
      onBlur: resetTilt,
    },
  };
}

export default useCardTilt;
