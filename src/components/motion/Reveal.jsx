import { motion, useReducedMotion } from "motion/react";

function Reveal({
  children,
  className,
  delay = 0,
  distance = 18,
  amount = 0.16,
  as = "div",
}) {
  const reducedMotion = useReducedMotion();
  const Component = motion[as] || motion.div;

  return (
    <Component
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: distance }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{
        duration: reducedMotion ? 0 : 0.62,
        delay: reducedMotion ? 0 : delay,
        ease: [0.2, 0.7, 0.2, 1],
      }}
    >
      {children}
    </Component>
  );
}

export default Reveal;
