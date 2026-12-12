"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  const reduced = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      className="h-[2px] w-full origin-left bg-gradient-to-r from-cyan to-indigo"
      style={{ scaleX: reduced ? scrollYProgress : scaleX }}
    />
  );
}
