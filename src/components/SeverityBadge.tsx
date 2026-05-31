import type { Severity } from "../data/chapters";
import { SEVERITY_COLOR, SEVERITY_SR_TEXT } from "../lib/severity";

interface SeverityBadgeProps {
  severity: Severity;
}

export function SeverityBadge({ severity }: SeverityBadgeProps) {
  const color = SEVERITY_COLOR[severity];

  return (
    <span
      className="inline-flex items-center rounded font-bold uppercase transition-shadow duration-[120ms]"
      style={{
        backgroundColor: `${color}1a`,
        border: `1px solid ${color}40`,
        color,
        fontSize: "10px",
        fontWeight: 700,
        letterSpacing: "0.08em",
        padding: "2px 7px",
      }}
    >
      <span aria-hidden="true">{severity}</span>
      <span className="sr-only">{SEVERITY_SR_TEXT[severity]}</span>
    </span>
  );
}
