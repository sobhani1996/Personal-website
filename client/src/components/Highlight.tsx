import type { ReactNode } from "react";

/** Words with a hand-drawn yellow underline, as used in page headings. */
export default function Highlight({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="relative z-10">{children}</span>
      <svg
        className="absolute -bottom-2 left-0 h-[0.32em] w-full text-primary"
        viewBox="0 0 300 18"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M3 13 C 70 4, 200 2, 297 11"
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </span>
  );
}

/** Faint blueprint grid used behind page heroes. */
export const gridTexture = {
  backgroundImage:
    "linear-gradient(to right, rgb(30 58 138 / 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgb(30 58 138 / 0.07) 1px, transparent 1px)",
  backgroundSize: "44px 44px",
};
