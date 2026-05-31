import { motion } from "framer-motion";

interface HeroProps {
  firstChapterId: string;
  chapterCount: number;
  itemCount: number;
}

const stack = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const rise = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export function Hero({ firstChapterId, chapterCount, itemCount }: HeroProps) {
  const scrollToFirst = () => {
    const el = document.getElementById(firstChapterId);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className="noise relative flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#f2f4f7", minHeight: "100dvh" }}
    >
      {/* Cool platinum atmosphere: soft sapphire radial wash fading into the page base. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          zIndex: 0,
          backgroundImage:
            "radial-gradient(120% 90% at 50% 0%, rgba(30,58,138,0.10) 0%, rgba(30,58,138,0.03) 38%, rgba(242,244,247,0) 70%)",
        }}
      />

      {/* Oversized typographic watermark behind the headline. */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontSize: "clamp(160px, 26vw, 420px)",
          fontWeight: 900,
          letterSpacing: "-0.06em",
          color: "rgba(15,23,42,0.035)",
          zIndex: 0,
          whiteSpace: "nowrap",
        }}
      >
        VIBE
      </span>

      <motion.div
        variants={stack}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-content px-6 text-center"
      >
        <motion.h1
          variants={rise}
          style={{
            fontSize: "clamp(48px, 7vw, 96px)",
            fontWeight: 900,
            letterSpacing: "-0.05em",
            lineHeight: 1.02,
            color: "#0f172a",
            margin: "0 auto",
            maxWidth: "16ch",
          }}
        >
          The Vibe Coding Awareness Guide
        </motion.h1>

        <motion.p
          variants={rise}
          style={{
            fontSize: "clamp(18px, 2.4vw, 24px)",
            fontWeight: 600,
            color: "#334155",
            margin: "24px auto 0",
          }}
        >
          Your AI built it. But did it build it right?
        </motion.p>

        <motion.p
          variants={rise}
          style={{
            fontSize: "clamp(16px, 2vw, 20px)",
            fontWeight: 400,
            lineHeight: 1.7,
            color: "#475569",
            margin: "16px auto 0",
            maxWidth: "44ch",
          }}
        >
          Everything your AI skipped, glossed over, or assumed you already knew.
        </motion.p>

        <motion.p
          variants={rise}
          style={{
            fontSize: "15px",
            lineHeight: 1.7,
            color: "#64748b",
            margin: "20px auto 0",
            maxWidth: "52ch",
            fontWeight: 500,
          }}
        >
          Seven chapters of the things your AI assistant never warned you about.
          The gap between "it works" and "it is ready to ship."
        </motion.p>

        <motion.div variants={rise} style={{ marginTop: "36px" }}>
          <motion.button
            type="button"
            onClick={scrollToFirst}
            whileHover={{
              y: -1,
              backgroundColor: "#15306e",
              boxShadow: "0 8px 24px rgba(30,58,138,0.28)",
            }}
            transition={{ duration: 0.12, ease: "easeOut" }}
            style={{
              backgroundColor: "#1e3a8a",
              color: "#ffffff",
              fontSize: "15px",
              fontWeight: 600,
              padding: "14px 32px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
            }}
          >
            Start Reading
          </motion.button>
        </motion.div>

        <motion.div
          variants={rise}
          className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1"
          style={{
            marginTop: "32px",
            fontSize: "13px",
            letterSpacing: "0.05em",
            color: "#64748b",
            fontWeight: 500,
          }}
        >
          <span>{chapterCount} chapters</span>
          <span aria-hidden="true">·</span>
          <span>{itemCount} things to check</span>
          <span aria-hidden="true">·</span>
          <span>100% free</span>
        </motion.div>
      </motion.div>
    </header>
  );
}
