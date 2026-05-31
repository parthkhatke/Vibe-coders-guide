import type { Severity } from "../data/chapters";

/** Severity colors tuned for WCAG AA contrast on the light platinum theme. */
export const SEVERITY_COLOR: Record<Severity, string> = {
  CRITICAL: "#b91c1c",
  WARNING: "#b45309",
  "HEADS UP": "#1d4ed8",
};

/** Plain-language screen-reader description for each severity level. */
export const SEVERITY_SR_TEXT: Record<Severity, string> = {
  CRITICAL: "Critical severity",
  WARNING: "Warning severity",
  "HEADS UP": "Heads up severity",
};
