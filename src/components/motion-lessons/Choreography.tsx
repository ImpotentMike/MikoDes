"use client";

import { useState } from "react";
import { motion } from "motion/react";

const EASE_EXPO = [0.22, 1, 0.36, 1] as const;
const N = 6;

type Mode = "together" | "staggered" | "varying";

const MODES: { key: Mode; label: string; description: string }[] = [
  {
    key: "together",
    label: "All at once",
    description: "Everything moves simultaneously — clear, but no rhythm.",
  },
  {
    key: "staggered",
    label: "Staggered",
    description: "Each element follows the last at a fixed interval.",
  },
  {
    key: "varying",
    label: "Varying",
    description:
      "Delays follow a curve — the stagger itself has easing.",
  },
];

function delay(mode: Mode, i: number): number {
  if (mode === "together")  return 0;
  if (mode === "staggered") return i * 0.07;
  // Varying: quadratic curve — early dots close together, later ones spread apart
  return Math.pow(i / (N - 1), 1.8) * 0.55;
}

export default function Choreography() {
  const [mode, setMode] = useState<Mode>("staggered");
  const [playKey, setPlayKey] = useState(0);

  function select(m: Mode) {
    setMode(m);
    setPlayKey((k) => k + 1);
  }

  const desc = MODES.find((m) => m.key === mode)?.description ?? "";

  return (
    <div className="bg-card border border-border rounded-card p-6 my-8 select-none">
      <div className="flex items-center justify-between mb-5">
        <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-muted">
          Choreography
        </p>
        <div className="flex gap-2">
          {MODES.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => select(key)}
              className={[
                "text-xs font-medium px-3 py-1.5 rounded-pill border transition-colors",
                mode === key
                  ? "border-accent text-accent bg-accent/10"
                  : "border-border text-muted hover:border-border-hover hover:text-foreground",
              ].join(" ")}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Dots stage */}
      <div className="flex items-center justify-center gap-5 h-14">
        {Array.from({ length: N }).map((_, i) => (
          <motion.div
            key={`${playKey}-${i}`}
            className="w-4 h-4 rounded-full bg-accent"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              ease: EASE_EXPO,
              delay: delay(mode, i),
            }}
          />
        ))}
      </div>

      <p className="mt-4 text-xs text-muted">{desc}</p>
    </div>
  );
}
