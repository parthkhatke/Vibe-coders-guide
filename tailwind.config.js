/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#080808",
        "layer-1": "#0d0d0d",
        "layer-2": "#0f0f0f",
        card: "#111111",
        "card-hover": "#161616",
        "card-expanded": "#131313",
        accent: "#6366f1",
        "accent-hover": "#7c3aed",
        critical: "#ff3b3b",
        warning: "#f59e0b",
        headsup: "#3b82f6",
        "text-primary": "#e2e8f0",
        "text-secondary": "#94a3b8",
        "text-tertiary": "#475569",
        "text-muted": "#64748b",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          "SF Mono",
          "Fira Code",
          "Cascadia Code",
          "Consolas",
          "monospace",
        ],
      },
      maxWidth: {
        content: "1120px",
        prose: "65ch",
      },
    },
  },
  plugins: [],
};
