"use client";

import Link from "next/link";
import { motion } from "motion/react";

interface LessonCardProps {
  number: string;
  title: string;
  description: string;
  href: string;
}

const EASE_EXPO = [0.22, 1, 0.36, 1] as const;

export default function LessonCard({
  number,
  title,
  description,
  href,
}: LessonCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: EASE_EXPO }}
      className="h-full"
    >
      <Link
        href={href}
        className={[
          "group flex flex-col gap-4 p-8 h-full",
          "bg-card rounded-card shadow-card",
        ].join(" ")}
      >
        <span className="font-mono text-accent text-xs">{number}</span>

        <div className="flex-1">
          <h3
            className={[
              "text-xl font-semibold text-foreground mb-2",
              "group-hover:text-accent transition-colors duration-200",
            ].join(" ")}
          >
            {title}
          </h3>
          <p className="text-muted text-sm leading-relaxed">{description}</p>
        </div>

        <span className="text-accent text-xs font-medium group-hover:underline underline-offset-4">
          Read lesson →
        </span>
      </Link>
    </motion.div>
  );
}
