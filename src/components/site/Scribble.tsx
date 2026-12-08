type ScribbleProps = {
  variant?: "circle" | "underline";
};

const PATHS = {
  circle:
    "M52 4 C 22 1, 3 12, 4 27 C 5 42, 30 48, 55 46 C 82 44, 98 34, 96 21 C 94 8, 70 2, 40 6",
  underline: "M1 6 C 18 1, 30 9, 48 5 S 80 2, 99 6",
};

// Hand-drawn accent stroke, drawn over a word in the brand blue.
export function Scribble({ variant = "underline" }: ScribbleProps) {
  const isCircle = variant === "circle";
  return (
    <svg
      viewBox={isCircle ? "0 0 100 50" : "0 0 100 10"}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={
        isCircle
          ? "pointer-events-none absolute -inset-x-[7%] -top-[22%] h-[144%] w-[114%] overflow-visible text-sky"
          : "pointer-events-none absolute inset-x-0 -bottom-[0.18em] h-[0.28em] w-full overflow-visible text-sky"
      }
    >
      <path
        pathLength={1}
        d={PATHS[variant]}
        fill="none"
        stroke="currentColor"
        strokeWidth={isCircle ? 3 : 4}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
