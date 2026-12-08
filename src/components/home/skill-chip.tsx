"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

// Deterministic per-chip motion (no Math.random, so server and client render the same).
function wander(index: number) {
  const dx = ((index * 7) % 5) - 2; // -2..2
  const dy = ((index * 5) % 5) - 2;
  return {
    x: [0, dx * 4 || 6, dx * -3, 0],
    y: [0, dy * -4 || -6, dy * 3, 0],
    rotateOffset: index % 2 === 0 ? 2 : -2,
    duration: 4 + ((index * 3) % 5) * 0.7,
    delay: (index % 4) * 0.25,
  };
}

export function SkillChip({
  label,
  index,
  className,
}: {
  label: string;
  index: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const tilt = index % 2 === 0 ? -1 : 1;
  const motionPath = wander(index);

  return (
    <motion.li
      style={{ rotate: tilt }}
      animate={
        reduce
          ? undefined
          : {
              x: motionPath.x,
              y: motionPath.y,
              rotate: [tilt, tilt + motionPath.rotateOffset, tilt - motionPath.rotateOffset, tilt],
            }
      }
      transition={{
        duration: motionPath.duration,
        ease: "easeInOut",
        repeat: Infinity,
        delay: motionPath.delay,
      }}
      whileHover={{ scale: 1.12, rotate: 0, transition: { type: "spring", stiffness: 300, damping: 14 } }}
      className={cn("rounded-full px-4 py-2 font-heading text-base font-bold", className)}
    >
      {label}
    </motion.li>
  );
}
