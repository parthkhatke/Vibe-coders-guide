import { motion } from "framer-motion";
import type { Chapter } from "../data/chapters";

interface ChapterNavProps {
  chapters: Chapter[];
  activeId: string;
}

export function ChapterNav({ chapters, activeId }: ChapterNavProps) {
  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      aria-label="Chapter navigation"
      className="sticky top-0 z-40"
      style={{
        height: "64px",
        backgroundColor: "rgba(242,244,247,0.9)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(15,23,42,0.08)",
      }}
    >
      <div
        className="mx-auto flex h-full max-w-content items-stretch gap-1 overflow-x-auto px-4"
        style={{ scrollbarWidth: "none" }}
      >
        {chapters.map((chapter) => {
          const isActive = chapter.id === activeId;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => handleClick(chapter.id)}
              aria-label={`Go to chapter ${chapter.number}: ${chapter.title}`}
              aria-current={isActive ? "true" : undefined}
              className="group relative flex shrink-0 items-center gap-2 whitespace-nowrap px-6"
              style={{
                background: isActive ? "rgba(255,255,255,0.04)" : "transparent",
                border: "none",
                cursor: "pointer",
                transition: "color 120ms ease",
              }}
            >
              <span aria-hidden="true" style={{ fontSize: "14px" }}>
                {chapter.icon}
              </span>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 500,
                  letterSpacing: "-0.01em",
                  color: isActive ? "#e2e8f0" : "#64748b",
                  transition: "color 120ms ease",
                }}
                className="group-hover:!text-[#94a3b8]"
              >
                {chapter.title}
              </span>
              {isActive && (
                <motion.span
                  layoutId="nav-active-indicator"
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0"
                  style={{ height: "2px", backgroundColor: "#6366f1" }}
                  transition={{
                    duration: 0.3,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
