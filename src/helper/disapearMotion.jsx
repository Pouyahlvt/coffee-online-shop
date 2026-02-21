import {motion , useInView} from "framer-motion";
import { useRef } from "react";

console.debug(motion)
 
export const DisappearDivY = ({ amount = 0.2,children, className = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    amount: {amount},
  });

  return (
    <motion.div
      ref={ref}
      animate={{
        opacity: inView ? 1 : 0,
        y: inView ? 0 : 50,
      }}
      transition={{ duration: 0.5 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const DisappearDivX = ({ amount = 0.2,children, className = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    amount: {amount},
  });

  return (
    <motion.div
      ref={ref}
      animate={{
        opacity: inView ? 1 : 0,
        X: inView ? 0 : 50,
      }}
      transition={{ duration: 0.5 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const DisappearDivScale = ({ amount = 0.2,children , xis = 0 ,className = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    amount: {amount},
  });

  return (
    <motion.div
      ref={ref}
      animate={{
        opacity: inView ? 1 : 0,
        x: inView ? 0 : {xis},
        scale: inView ? 1 : 0, 
      }}
      transition={{ duration: 0.7 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};