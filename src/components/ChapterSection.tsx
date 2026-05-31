import { useState } from "react";
import { motion } from "framer-motion";
import type { Chapter } from "../data/chapters";
import { AwarenessItem } from "./AwarenessItem";

interface ChapterSectionProps {
  chapter: Chapter;
  background: string;
}

const headerVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

function Watermark({ number }: { number: string }) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 0.04 }}
      viewport={{ amount: 0.1, once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{
        position: "absolute",
        top: "-0.3em",
        left: "-0.04em",
        fontSize: "clamp(120px, 15vw, 200px)",
        fontWeight: 900,
        color: "rgba(255,255,255,0.04)",
        letterSpacing: "-0.05em",
        lineHeight: 1,
        pointerEvents: "none",
        userSelect: "none",
        zIndex: 0,
      }}
    >
      {number}
    </motion.span>
  );
}

function ChapterMeta({ chapter }: { chapter: Chapter }) {
  return (
    <div style={{ position: "relative" }}>
      <Watermark number={chapter.number} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div
          aria-hidden="true"
          style={{ fontSize: "28px", marginBottom: "16px" }}
        >
          {chapter.icon}
        </div>
        <h2
          style={{
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "#e2e8f0",
            margin: "0 0 10px",
          }}
        >
          {chapter.title}
        </h2>
        <p
          style={{
            fontSize: "16px",
            fontStyle: "italic",
            color: "#64748b",
            margin: "0 0 20px",
          }}
        >
          {chapter.tagline}
        </p>
        <p
          className="max-w-prose"
          style={{
            fontSize: "14px",
            lineHeight: 1.75,
            color: "#94a3b8",
            margin: "0 0 16px",
          }}
        >
          {chapter.intro}
        </p>
        <div
          className="uppercase"
          style={{
            fontSize: "11px",
            letterSpacing: "0.12em",
            color: "#475569",
          }}
        >
          {chapter.items.length} things to check
        </div>
      </div>
    </div>
  );
}

export function ChapterSection({ chapter, background }: ChapterSectionProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const isOdd = parseInt(chapter.number, 10) % 2 === 1;

  const itemList = (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ amount: 0.1, once: true }}
      transition={{ staggerChildren: 0.08 }}
      className="flex flex-col gap-3"
    >
      {chapter.items.map((item) => (
        <motion.div key={item.id} variants={itemVariants}>
          <AwarenessItem
            {...item}
            isOpen={openId === item.id}
            onToggle={() =>
              setOpenId((prev) => (prev === item.id ? null : item.id))
            }
          />
        </motion.div>
      ))}
    </motion.div>
  );

  return (
    <section
      id={chapter.id}
      className="noise"
      style={{ position: "relative", backgroundColor: background }}
      aria-label={`Chapter ${chapter.number}: ${chapter.title}`}
    >
      <div
        className="mx-auto max-w-content px-6"
        style={{ position: "relative", zIndex: 1, padding: "100px 24px 120px" }}
      >
        {isOdd ? (
          <div className="grid grid-cols-1 gap-12 md:grid-cols-[minmax(0,360px)_1fr]">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ amount: 0.1, once: true }}
              variants={headerVariants}
              className="md:sticky md:self-start md:border-r md:border-white/[0.06] md:pr-10"
              style={{ top: "80px" }}
            >
              <ChapterMeta chapter={chapter} />
            </motion.div>
            <div>{itemList}</div>
          </div>
        ) : (
          <div className="mx-auto flex max-w-3xl flex-col gap-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ amount: 0.1, once: true }}
              variants={headerVariants}
            >
              <ChapterMeta chapter={chapter} />
            </motion.div>
            {itemList}
          </div>
        )}
      </div>
    </section>
  );
}
