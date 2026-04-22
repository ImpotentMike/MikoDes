"use client";

import { motion } from "motion/react";
import LessonCard from "@/components/LessonCard";

interface Lesson {
  slug: string;
  number: string;
  title: string;
  description: string;
}

const EASE_EXPO = [0.22, 1, 0.36, 1] as const;

export default function LessonsGrid({ lessons }: { lessons: Lesson[] }) {
  return (
    <section id="lessons" className="px-6 py-32">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: EASE_EXPO }}
          className="mb-20"
        >
          <p className="text-accent text-xs font-semibold tracking-[0.2em] uppercase mb-5">
            Curriculum
          </p>
          <h2 className="text-[clamp(40px,6vw,72px)] font-semibold tracking-tight text-foreground leading-[1.05]">
            What you&apos;ll learn
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {lessons.map((lesson, i) => (
            <motion.div
              key={lesson.slug}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: i * 0.07, ease: EASE_EXPO }}
            >
              <LessonCard
                number={lesson.number}
                title={lesson.title}
                description={lesson.description}
                href={`/lessons/${lesson.slug}`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
