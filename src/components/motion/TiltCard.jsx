import { motion } from "motion/react";
import useCardTilt from "./useCardTilt";

function TiltCard({ children, className, ...props }) {
  const { motionProps } = useCardTilt();

  return (
    <motion.button
      className={className}
      {...motionProps}
      {...props}
      whileTap={{ scale: 0.985 }}
    >
      {children}
    </motion.button>
  );
}

export default TiltCard;
