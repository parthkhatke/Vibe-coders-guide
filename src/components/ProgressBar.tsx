import { useScrollProgress } from "../hooks/useScrollProgress";

export function ProgressBar() {
  const progress = useScrollProgress();

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0"
      style={{ height: "2px", backgroundColor: "transparent", zIndex: 9999 }}
    >
      <div
        style={{
          height: "100%",
          width: "100%",
          background: "linear-gradient(to right, #6366f1, #8b5cf6)",
          transform: `scaleX(${progress})`,
          transformOrigin: "left",
        }}
      />
    </div>
  );
}
