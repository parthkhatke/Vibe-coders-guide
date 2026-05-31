import { useEffect, useRef, useState } from "react";

export function Footer() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleShare = () => {
    void navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <footer
      className="noise relative"
      style={{
        backgroundColor: "#0a0a0a",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div
        className="mx-auto flex max-w-content flex-col gap-10 px-6 md:flex-row md:items-end md:justify-between"
        style={{ position: "relative", zIndex: 1, padding: "80px 24px" }}
      >
        <div style={{ maxWidth: "32ch" }}>
          <div
            style={{
              fontSize: "clamp(22px, 3vw, 32px)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#e2e8f0",
              lineHeight: 1.2,
            }}
          >
            The Vibe Coding Awareness Guide
          </div>
          <p
            style={{
              fontSize: "15px",
              color: "#94a3b8",
              margin: "12px 0 0",
              lineHeight: 1.6,
            }}
          >
            Your AI built it. But did it build it right?
          </p>
          <p
            style={{
              fontSize: "14px",
              color: "#475569",
              margin: "16px 0 0",
              fontStyle: "italic",
            }}
          >
            Built for vibe coders, by someone who's seen the damage.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="View this project on GitHub"
            style={{
              fontSize: "13px",
              fontWeight: 500,
              color: "#64748b",
              textDecoration: "none",
              padding: "10px 16px",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: "8px",
              transition: "color 120ms ease, border-color 120ms ease",
            }}
            className="hover:!text-[#94a3b8] hover:!border-[rgba(255,255,255,0.12)]"
          >
            GitHub
          </a>
          <button
            type="button"
            onClick={handleShare}
            aria-label="Copy this page link to clipboard"
            style={{
              fontSize: "13px",
              fontWeight: 600,
              color: copied ? "#6366f1" : "#e2e8f0",
              backgroundColor: "transparent",
              padding: "10px 16px",
              border: "1px solid rgba(99,102,241,0.4)",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "color 120ms ease",
            }}
          >
            {copied ? "Copied!" : "Share"}
          </button>
        </div>
      </div>
    </footer>
  );
}
