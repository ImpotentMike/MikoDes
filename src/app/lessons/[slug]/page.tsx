import { notFound } from "next/navigation";
import Link from "next/link";
import type { ComponentType } from "react";
import SectionHeader from "@/components/SectionHeader";
import { LESSONS } from "@/lib/lessons";

// Static map keeps webpack's module graph intact
const MDX: Record<string, () => Promise<{ default: ComponentType }>> = {
  "hierarchy":        () => import("@/content/lessons/01-hierarchy.mdx"),
  "typography":       () => import("@/content/lessons/02-typography.mdx"),
  "color-contrast":   () => import("@/content/lessons/03-color.mdx"),
  "spacing-rhythm":   () => import("@/content/lessons/04-spacing.mdx"),
  "motion":           () => import("@/content/lessons/05-motion.mdx"),
  "systems-thinking": () => import("@/content/lessons/06-systems.mdx"),
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(MDX).map((slug) => ({ slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function LessonPage({ params }: Props) {
  const { slug } = await params;

  const loader = MDX[slug];
  if (!loader) notFound();

  const { default: Content } = await loader();
  const meta = LESSONS.find((l) => l.slug === slug);
  if (!meta) notFound();

  const currentIndex = LESSONS.findIndex((l) => l.slug === slug);
  const nextLesson = LESSONS[currentIndex + 1] ?? null;

  return (
    <main className="min-h-dvh pt-40 pb-32 px-6">
      <div className="max-w-3xl mx-auto">

        <SectionHeader
          eyebrow={meta.eyebrow}
          title={meta.title}
          lede={meta.description}
        />

        <div className="mt-16">
          <Content />
        </div>

        <nav className="mt-24 pt-10 border-t border-border">
          {nextLesson ? (
            <div className="flex flex-col gap-1">
              <span className="text-muted text-xs tracking-widest uppercase">
                Next lesson
              </span>
              <Link
                href={`/lessons/${nextLesson.slug}`}
                className="text-foreground font-semibold text-xl hover:text-accent transition-colors duration-200"
              >
                {nextLesson.title} →
              </Link>
            </div>
          ) : (
            <Link
              href="/"
              className="text-muted text-sm hover:text-foreground transition-colors duration-200"
            >
              ← Back to all lessons
            </Link>
          )}
        </nav>

      </div>
    </main>
  );
}
