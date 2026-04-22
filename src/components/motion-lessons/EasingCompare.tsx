"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const DOT = 12;
const EASE_EXPO = [0.22, 1, 0.36, 1] as const;

const ROWS = [
  {
    label: "Linear",
    sublabel: "constant rate",
    trans: {
      duration: 1.4,
      ease: "linear" as const,
      repeat: Infinity,
      repeatDelay: 1,
      repeatType: "loop" as const,
    },
  },
  {
    label: "Ease-out",
    sublabel: "decelerates",
    trans: {
      duration: 1.4,
      ease: [0, 0, 0.58, 1] as const,
      repeat: Infinity,
      repeatDelay: 1,
      repeatType: "loop" as const,
    },
  },
  {
    label: "Ease-out-expo",
    sublabel: "snappy deceleration",
    trans: {
      duration: 1.4,
      ease: EASE_EXPO,
      repeat: Infinity,
      repeatDelay: 1,
      repeatType: "loop" as const,
    },
  },
  {
    label: "Spring",
    sublabel: "overshoot + settle",
    trans: {
      type: "spring" as const,
      duration: 1.4,
      bounce: 0.18,
      repeat: Infinity,
      repeatDelay: 1,
      repeatType: "loop" as const,
    },
  },
] as const;

export default function EasingCompare() {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState(0);
  const [playKey, setPlayKey] = useState(0);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setRange(el.offsetWidth - DOT);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="bg-card border border-border rounded-card p-6 my-8 select-none overflow-hidden">
      <div className="flex items-center justify-between mb-5">
        <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-muted">
          Easing comparison
        </p>
        <button
          onClick={() => setPlayKey((k) => k + 1)}
          className="text-xs font-semibold px-4 py-1.5 rounded-pill bg-surface-elevated border border-border hover:border-border-hover text-foreground transition-colors"
        >
          Replay
        </button>
      </div>

      <div className="space-y-4">
        {/* Sentinel: measures available track width */}
        <div className="flex items-center gap-4" aria-hidden>
          <div className="w-36 shrink-0" />
          <div ref={sentinelRef} className="flex-1 h-0 overflow-hidden" />
        </div>

        {ROWS.map(({ label, sublabel, trans }) => (
          <div key={label} className="flex items-center gap-4">
            <div className="w-36 shrink-0">
              <p className="text-xs font-mono text-foreground">{label}</p>
              <p className="text-[10px] text-muted mt-0.5">{sublabel}</p>
            </div>
            <div className="relative flex-1 h-3 flex items-center">
              <div className="absolute inset-0 rounded-full bg-surface-elevated" />
              {range > 0 && (
                <motion.div
                  key={playKey}
                  className="absolute left-0 top-0 w-3 h-3 rounded-full bg-accent"
                  initial={{ x: 0 }}
                  animate={{ x: range }}
                  transition={trans}
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
