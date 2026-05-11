import { useEffect, useState } from "react";

// Deterministic ambient particle field — no Math.random in render to avoid SSR hydration mismatch.
const SEED = [
  [12, 18, 3, 0], [78, 22, 4, 1.2], [34, 65, 2, 2.4], [88, 70, 3, 0.6],
  [22, 40, 4, 3.1], [60, 12, 2, 1.7], [45, 85, 3, 4.2], [10, 80, 4, 2.8],
  [70, 55, 2, 0.9], [55, 30, 3, 3.6], [90, 45, 2, 1.4], [5, 55, 3, 2.1],
  [38, 8, 2, 4.7], [82, 88, 3, 0.3], [65, 75, 4, 2.6], [28, 25, 2, 1.1],
  [50, 60, 3, 3.3], [95, 15, 2, 4.0], [15, 92, 3, 0.8], [72, 38, 2, 2.0],
];

export function Particles({ className = "" }: { className?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    // Lower particle count on smaller / lower-end screens.
    const isSmall = window.matchMedia("(max-width: 768px)").matches;
    setCount(isSmall ? 8 : SEED.length);
  }, []);

  if (count === 0) return null;

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden [contain:paint] ${className}`}
    >
      {SEED.slice(0, count).map(([x, y, s, d], i) => (
        <span
          key={i}
          className="absolute rounded-full bg-[oklch(0.85_0.1_95_/_0.6)] motion-safe:animate-drift will-change-transform [transform:translateZ(0)] [backface-visibility:hidden]"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            width: `${s}px`,
            height: `${s}px`,
            animationDelay: `${d}s`,
            boxShadow: "0 0 10px oklch(0.85 0.1 95 / 0.6)",
          }}
        />
      ))}
    </div>
  );
}
