"use client";

import { motion } from "motion/react";

const EASE_EXPO = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const word = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASE_EXPO,
    },
  },
};

const HEADLINE = "Level up, deliberately.";
const WORDS = HEADLINE.split(" ");

export default function HeroSection() {
  return (
    <section className="min-h-dvh flex flex-col justify-center px-6">
      <div className="max-w-5xl mx-auto w-full">
        <motion.h1
          variants={container}
          initial="hidden"
          animate="visible"
          className="text-[clamp(48px,10vw,144px)] font-semibold tracking-tight leading-[1.04] text-foreground"
        >
          {WORDS.map((w, i) => (
            <motion.span
              key={i}
              variants={word}
              className="inline-block"
              style={{ marginRight: i < WORDS.length - 1 ? "0.22em" : 0 }}
            >
              {w}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.54, ease: EASE_EXPO }}
          className="mt-8 text-xl text-muted"
        >
          Six lessons on the principles behind great interface design.
        </motion.p>
      </div>
    </section>
  );
}
