"use client";

import { useState } from "react";
import { motion } from "motion/react";

const EASE_EXPO = [0.22, 1, 0.36, 1] as const;
const N = 4;

export default function ReducedMotionDemo() {
  const [reduced, setReduced] = useState(false);
  const [key, setKey] = useState(0);

  function toggle() {
    setReduced((r) => !r);
    setKey((k) => k + 1);
  }

  return (
    <div className="bg-card border border-border rounded-card p-6 my-8 select-none">
      <div className="flex items-center justify-between mb-5">
        <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-muted">
          Reduced motion
        </p>
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-muted">
            {reduced ? "on" : "off"}
          </span>
          {/* Toggle switch */}
          <button
            role="switch"
            aria-checked={reduced}
            onClick={toggle}
            className={[
              "relative inline-flex h-6 w-11 rounded-pill",
              "transition-colors duration-200",
              reduced ? "bg-accent" : "bg-surface-elevated border border-border",
            ].join(" ")}
          >
            <span
              className={[
                "absolute top-1 h-4 w-4 rounded-full bg-foreground",
                "transition-transform duration-200",
                reduced ? "translate-x-5" : "translate-x-1",
              ].join(" ")}
            />
          </button>
        </div>
      </div>

      {/* Demo cards */}
      <div className="grid grid-cols-4 gap-3">
        {Array.from({ length: N }).map((_, i) => (
          <motion.div
            key={`${key}-${i}`}
            className="h-10 rounded-md bg-surface-elevated border border-border"
            initial={{ opacity: 0, y: reduced ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduced ? 0 : 0.6,
              ease: EASE_EXPO,
              delay: reduced ? 0 : i * 0.07,
            }}
          />
        ))}
      </div>

      <p className="mt-4 text-xs text-muted">
        {reduced
          ? "Reduced motion on — content appears instantly, no movement."
          : "Reduced motion off — elements animate in with staggered ease-out-expo."}
      </p>
    </div>
  );
}
