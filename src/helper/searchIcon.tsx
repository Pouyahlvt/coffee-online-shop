"use client";

import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";

const pathVariant: Variants = {
  normal: { pathLength: 1, opacity: 1, pathOffset: 0 },
  animate: {
    pathLength: [0, 1],
    opacity: [0, 1],
    pathOffset: [1, 0],
  },
};

const circleVariant: Variants = {
  normal: {
    pathLength: 1,
    pathOffset: 0,
    scale: 1,
  },
  animate: {
    pathLength: [0, 1],
    pathOffset: [1, 0],
    scale: [0.5, 1],
  },
};

export const SearchIcon = () => {
  const controls = useAnimation();

  return (
    <div
      onMouseEnter={() => controls.start("animate")}
      onMouseLeave={() => controls.start("normal")}>
      <motion.svg
        viewBox="0 0 24 24"
        className="w-12 h-12 text-[#6f4e37]"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round">
        <motion.path
        variants={pathVariant}
          transition={{
            delay: 0,
            duration: 0.5,
          }}
          animate={controls} 
        d="M18 11C18 14.866 14.866 18 11 18C7.13401 18 4 14.866 4 11C4 7.13401 7.13401 4 11 4C14.866 4 18 7.13401 18 11Z" />
        <motion.path
          d="M20 20L18 18"
          variants={pathVariant}
          transition={{
            delay: 0,
            duration: 0.7,
          }}
          animate={controls}
          strokeWidth={2.4}
        />
      </motion.svg>
    </div>
  );
};
