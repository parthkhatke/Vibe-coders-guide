import { useMemo } from "react";
import { MotionConfig } from "framer-motion";
import { chapters } from "./data/chapters";
import { Hero } from "./components/Hero";
import { ChapterNav } from "./components/ChapterNav";
import { ChapterSection } from "./components/ChapterSection";
import { ProgressBar } from "./components/ProgressBar";
import { Footer } from "./components/Footer";
import { useActiveChapter } from "./hooks/useActiveChapter";

const SECTION_BACKGROUNDS = ["#f2f4f7", "#eef1f5", "#eaeef3"];

export default function App() {
  const chapterIds = useMemo(() => chapters.map((c) => c.id), []);
  const itemCount = useMemo(
    () => chapters.reduce((sum, c) => sum + c.items.length, 0),
    [],
  );
  const activeId = useActiveChapter(chapterIds);

  return (
    <MotionConfig reducedMotion="user">
      <ProgressBar />
      <Hero
        firstChapterId={chapters[0].id}
        chapterCount={chapters.length}
        itemCount={itemCount}
      />
      <ChapterNav chapters={chapters} activeId={activeId} />
      <main>
        {chapters.map((chapter, index) => (
          <ChapterSection
            key={chapter.id}
            chapter={chapter}
            background={SECTION_BACKGROUNDS[index % SECTION_BACKGROUNDS.length]}
          />
        ))}
      </main>
      <Footer />
    </MotionConfig>
  );
}
