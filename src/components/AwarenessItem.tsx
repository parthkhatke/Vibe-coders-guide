import { motion } from "framer-motion";
import type { Severity } from "../data/chapters";
import { SEVERITY_COLOR } from "../lib/severity";
import { SeverityBadge } from "./SeverityBadge";

interface AwarenessItemProps {
  id: string;
  title: string;
  severity: Severity;
  whatItIs: string;
  whyItMatters: string;
  howToFix: string;
  codeSnippet: string | null;
  isOpen: boolean;
  onToggle: () => void;
}

function Field({
  label,
  body,
  divider,
}: {
  label: string;
  body: string;
  divider?: boolean;
}) {
  return (
    <div
      style={
        divider
          ? {
              borderTop: "1px solid rgba(255,255,255,0.06)",
              paddingTop: "20px",
              marginTop: "20px",
            }
          : undefined
      }
    >
      <div
        className="uppercase"
        style={{
          color: "#475569",
          fontSize: "10px",
          letterSpacing: "0.12em",
          marginBottom: "6px",
        }}
      >
        {label}
      </div>
      <p
        className="max-w-prose"
        style={{
          color: "#94a3b8",
          fontSize: "14px",
          lineHeight: 1.75,
          margin: 0,
        }}
      >
        {body}
      </p>
    </div>
  );
}

export function AwarenessItem({
  id,
  title,
  severity,
  whatItIs,
  whyItMatters,
  howToFix,
  codeSnippet,
  isOpen,
  onToggle,
}: AwarenessItemProps) {
  const color = SEVERITY_COLOR[severity];
  const panelId = `${id}-panel`;
  const buttonId = `${id}-button`;

  return (
    <motion.div
      initial={false}
      whileHover={{
        y: -2,
        backgroundColor: "#161616",
        borderColor: "rgba(255,255,255,0.12)",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.08), 0 8px 32px rgba(0,0,0,0.4)",
      }}
      transition={{ duration: 0.12, ease: "easeOut" }}
      animate={{
        backgroundColor: isOpen ? "#131313" : "#111111",
        boxShadow: isOpen
          ? `inset 0 0 60px ${color}0a`
          : "0 0 0 rgba(0,0,0,0)",
      }}
      style={{
        border: "1px solid rgba(255,255,255,0.06)",
        borderLeft: `3px solid ${isOpen ? color : `${color}99`}`,
        borderRadius: "8px",
        overflow: "hidden",
      }}
    >
      <button
        id={buttonId}
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex w-full items-center justify-between gap-4 text-left"
        style={{
          padding: "20px 24px",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          color: "inherit",
        }}
      >
        <span
          style={{
            color: "#e2e8f0",
            fontSize: "15px",
            fontWeight: 600,
          }}
        >
          {title}
        </span>
        <span className="flex shrink-0 items-center gap-3">
          <SeverityBadge severity={severity} />
          <motion.span
            aria-hidden="true"
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ color: "#475569", fontSize: "12px", lineHeight: 1 }}
          >
            ▾
          </motion.span>
        </span>
      </button>

      <div className="accordion-grid" data-open={isOpen}>
        <div className="accordion-inner">
          <div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            aria-hidden={!isOpen}
          >
            <motion.div
              initial={false}
              animate={{
                opacity: isOpen ? 1 : 0,
                y: isOpen ? 0 : 8,
              }}
              transition={{
                duration: 0.3,
                delay: isOpen ? 0.1 : 0,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col"
              style={{ padding: "4px 24px 24px" }}
            >
              <Field label="What it is" body={whatItIs} />
              <Field label="Why it matters" body={whyItMatters} divider />
              <div
                style={{
                  marginTop: "20px",
                  padding: "16px 18px",
                  background: "rgba(99,102,241,0.04)",
                  borderRadius: "6px",
                  borderTop: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <Field label="How to fix it" body={howToFix} />
              </div>
              {codeSnippet && (
                <pre
                  className="font-mono"
                  style={{
                    background: "rgba(99,102,241,0.08)",
                    borderLeft: "2px solid #6366f1",
                    borderRadius: "0 6px 6px 0",
                    padding: "14px 16px",
                    fontSize: "13px",
                    color: "#a5b4fc",
                    overflowX: "auto",
                    margin: "20px 0 0",
                  }}
                >
                  <code>{codeSnippet}</code>
                </pre>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
