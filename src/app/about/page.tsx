"use client";

import { motion } from "motion/react";
import Link from "next/link";

const ease = [0.22, 1, 0.36, 1] as const;

const values = [
  {
    title: "Clarity over cleverness",
    body: "Great design is immediately understood. We favour the obvious solution over the impressive one.",
  },
  {
    title: "Constraints are features",
    body: "Limitations force better decisions. Every constraint is an invitation to think more carefully.",
  },
  {
    title: "Motion with meaning",
    body: "Animation should communicate, not decorate. Every transition earns its place.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-dvh pt-40 pb-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="text-accent text-xs font-semibold tracking-[0.2em] uppercase mb-8"
        >
          About
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease }}
          className="text-[clamp(48px,7vw,88px)] font-semibold tracking-tight leading-[1.05] text-foreground mb-10"
        >
          Design is a<br />
          <span className="text-accent">craft.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.22, ease }}
          className="max-w-2xl space-y-5 mb-24"
        >
          <p className="text-xl text-muted-2 leading-relaxed">
            MikoDes is a microsite dedicated to teaching the principles behind
            great UI/UX — the kind that feels inevitable in retrospect.
          </p>
          <p className="text-lg text-muted leading-relaxed">
            Each lesson distills a core concept into practical, actionable
            knowledge. No fluff, no jargon — just the fundamentals that separate
            good design from great design.
          </p>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="mb-12"
        >
          <p className="text-accent text-xs font-semibold tracking-[0.2em] uppercase mb-8">
            What we believe
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1, ease }}
                className="p-8 bg-card rounded-card shadow-card"
              >
                <h3 className="text-base font-semibold text-foreground mb-3">
                  {v.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
        >
          <Link
            href="/#lessons"
            className="inline-flex items-center gap-2 px-5 py-2 bg-accent text-white font-semibold text-sm rounded-md hover:brightness-110 transition-[filter] duration-200"
          >
            Explore the lessons →
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
