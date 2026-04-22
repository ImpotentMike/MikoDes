"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";

const EASE_EXPO = [0.22, 1, 0.36, 1] as const;

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          transition: { duration: 0.4, ease: EASE_EXPO },
        }}
        exit={{
          opacity: 0,
          transition: { duration: 0.2, ease: EASE_EXPO },
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
