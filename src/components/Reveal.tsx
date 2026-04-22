"use client";

import { motion } from "motion/react";
import { useMotion } from "@/providers/MotionContext";

const EASE_EXPO = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
}

export default function Reveal({ children, className }: RevealProps) {
  const { reducedMotion } = useMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: reducedMotion ? 0 : 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, ease: EASE_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
