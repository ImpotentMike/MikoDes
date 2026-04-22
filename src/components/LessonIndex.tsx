import LessonCard from "@/components/LessonCard";
import Reveal from "@/components/Reveal";

interface Lesson {
  slug: string;
  number: string;
  title: string;
  description: string;
}

export default function LessonIndex({ lessons }: { lessons: Lesson[] }) {
  return (
    <div className="flex flex-col gap-24">
      {lessons.map((lesson) => (
        <Reveal key={lesson.slug}>
          <LessonCard
            number={lesson.number}
            title={lesson.title}
            description={lesson.description}
            href={`/lessons/${lesson.slug}`}
          />
        </Reveal>
      ))}
    </div>
  );
}
