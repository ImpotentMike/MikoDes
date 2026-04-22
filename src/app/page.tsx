import HeroSection from "@/components/HeroSection";
import SectionHeader from "@/components/SectionHeader";
import LessonIndex from "@/components/LessonIndex";
import { LESSONS } from "@/lib/lessons";

export default function HomePage() {
  return (
    <main>
      <HeroSection />

      <section className="px-6 pb-40">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            eyebrow="Six lessons"
            title="The curriculum"
            lede="Everything you need to design interfaces that feel considered, not assembled."
          />
          <LessonIndex lessons={LESSONS} />
        </div>
      </section>
    </main>
  );
}
