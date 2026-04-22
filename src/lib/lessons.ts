export interface LessonMeta {
  slug: string;
  number: string;
  title: string;
  description: string;
  eyebrow: string;
}

export const LESSONS: LessonMeta[] = [
  {
    slug: "hierarchy",
    number: "01",
    title: "Hierarchy",
    description:
      "How to arrange elements so the reader knows exactly where to look first.",
    eyebrow: "Lesson 01",
  },
  {
    slug: "typography",
    number: "02",
    title: "Typography",
    description:
      "Choosing typefaces, sizes, and weights that serve the content, not the designer.",
    eyebrow: "Lesson 02",
  },
  {
    slug: "color-contrast",
    number: "03",
    title: "Color & contrast",
    description:
      "Building palettes that communicate meaning and remain accessible under every condition.",
    eyebrow: "Lesson 03",
  },
  {
    slug: "spacing-rhythm",
    number: "04",
    title: "Spacing & rhythm",
    description:
      "Using space as a design element to create flow, emphasis, and visual calm.",
    eyebrow: "Lesson 04",
  },
  {
    slug: "motion",
    number: "05",
    title: "Motion",
    description:
      "Animating with intention so every transition earns its place on screen.",
    eyebrow: "Lesson 05",
  },
  {
    slug: "systems-thinking",
    number: "06",
    title: "Systems thinking",
    description:
      "Designing components and patterns that scale without fracturing over time.",
    eyebrow: "Lesson 06",
  },
];
