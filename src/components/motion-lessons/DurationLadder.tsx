"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const SQUARE = 36;
const EASE_EXPO = [0.22, 1, 0.36, 1] as const;

type Ms = 150 | 400 | 900;

const DURATIONS: { ms: Ms; verdict: string }[] = [
  { ms: 150, verdict: "Too fast — the motion disappears." },
  { ms: 400, verdict: "Just right — responsive and readable." },
  { ms: 900, verdict: "Too slow — the user is waiting." },
];

export default function DurationLadder() {
  const trackRef = useRef<HTMLDivElement>(null);
  const rangeRef = useRef(0);
  const [range, setRange] = useState(0);
  const [active, setActive] = useState<Ms>(400);
  const [xTarget, setXTarget] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const w = el.offsetWidth - SQUARE;
      rangeRef.current = w;
      setRange(w);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  function trigger(ms: Ms) {
    setActive(ms);
    // Toggle between left and right so the user can compare multiple clicks
    setXTarget((prev) => (prev === 0 ? rangeRef.current : 0));
  }

  const verdict = DURATIONS.find((d) => d.ms === active)?.verdict ?? "";

  return (
    <div className="bg-card border border-border rounded-card p-6 my-8 select-none overflow-hidden">
      <div className="flex items-center justify-between mb-5">
        <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-muted">
          Duration
        </p>
        <div className="flex gap-2">
          {DURATIONS.map(({ ms }) => (
            <button
              key={ms}
              onClick={() => trigger(ms)}
              className={[
                "text-xs font-mono px-3 py-1.5 rounded-pill border transition-colors",
                active === ms
                  ? "border-accent text-accent bg-accent/10"
                  : "border-border text-muted hover:border-border-hover hover:text-foreground",
              ].join(" ")}
            >
              {ms}ms
            </button>
          ))}
        </div>
      </div>

      {/* Track */}
      <div ref={trackRef} className="relative h-9">
        <motion.div
          className="absolute left-0 top-0 w-9 h-9 rounded-md bg-accent"
          animate={{ x: xTarget }}
          transition={{ duration: active / 1000, ease: EASE_EXPO }}
        />
      </div>

      <p className="mt-4 text-xs text-muted">{verdict}</p>
    </div>
  );
}
