"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";

export default function Nav() {
  const { scrollY } = useScroll();

  // Background fades in from scrollY 0 → 40
  const bgOpacity = useTransform(scrollY, [0, 40], [0, 1]);
  // Hairline border fades in from scrollY 24 → 48
  const borderOpacity = useTransform(scrollY, [24, 48], [0, 1]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-12">
      {/* Frosted background layer */}
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-background/80 backdrop-blur-2xl"
        style={{ opacity: bgOpacity }}
      />

      {/* Hairline bottom border */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-border"
        style={{ opacity: borderOpacity }}
      />

      <nav className="relative max-w-6xl mx-auto px-6 h-full flex items-center justify-between">
        <Link
          href="/"
          className="font-bold text-xl text-foreground tracking-tight select-none"
        >
          MikoDes
        </Link>

        <div className="flex items-center gap-8">
          <Link
            href="/#lessons"
            className="text-muted text-xs hover:text-foreground transition-colors duration-200"
          >
            Lessons
          </Link>
          <Link
            href="/about"
            className="text-muted text-xs hover:text-foreground transition-colors duration-200"
          >
            About
          </Link>
          <Link
            href="/lessons/typography"
            className="text-xs font-semibold px-4 py-1.5 rounded-pill bg-accent text-white hover:brightness-110 transition-[filter] duration-200"
          >
            Start →
          </Link>
        </div>
      </nav>
    </header>
  );
}
