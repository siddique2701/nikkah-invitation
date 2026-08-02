"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed left-0 top-0 z-40 hidden h-full w-1 md:block"
      aria-hidden="true"
    >
      <motion.div
        style={{ scaleY, originY: 0 }}
        className="h-full w-full bg-gradient-to-b from-brass/80 via-brass/40 to-transparent"
      />
    </div>
  );
}
