"use client";

import { useEffect } from "react";
import { MotionConfig, useReducedMotion } from "motion/react";
import Lenis from "lenis";
import { MotionContext } from "@/providers/MotionContext";

export default function ClientShell({
  children,
}: {
  children: React.ReactNode;
}) {
  // Single source: read OS preference once and share via context
  const prefersReducedMotion = useReducedMotion() ?? false;

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
    });

    // Keep Framer Motion's useScroll in sync.
    // Lenis runs on native scroll, so window.scrollY is already updated —
    // this callback ensures any extra scroll subscribers stay consistent.
    lenis.on("scroll", () => {
      // window.scrollY is live; no manual dispatch needed for Framer Motion.
    });

    let rafId: number;

    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [prefersReducedMotion]);

  return (
    // MotionConfig handles all Framer Motion components globally:
    // reduced-motion → durations collapse to near-zero automatically.
    <MotionConfig reducedMotion="user">
      <MotionContext.Provider value={{ reducedMotion: prefersReducedMotion }}>
        {children}
      </MotionContext.Provider>
    </MotionConfig>
  );
}
