import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

const springOptions = {
  stiffness: 260,
  damping: 22,
  mass: 0.35,
};

function Magnetic({ children, as = "div", strength = 10, ...props }) {
  const reducedMotion = useReducedMotion();
  const xValue = useMotionValue(0);
  const yValue = useMotionValue(0);
  const x = useSpring(xValue, springOptions);
  const y = useSpring(yValue, springOptions);
  const Component = motion[as] || motion.div;

  function handlePointerMove(event) {
    if (reducedMotion || event.pointerType === "touch") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    xValue.set(((event.clientX - bounds.left) / bounds.width - 0.5) * strength);
    yValue.set(((event.clientY - bounds.top) / bounds.height - 0.5) * strength);
  }

  function resetPosition() {
    xValue.set(0);
    yValue.set(0);
  }

  return (
    <Component
      {...props}
      style={reducedMotion ? props.style : { ...props.style, x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPosition}
      onBlur={resetPosition}
    >
      {children}
    </Component>
  );
}

export default Magnetic;
