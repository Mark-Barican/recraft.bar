import type { SVGProps } from "react";

const GLYPHS = (
  <>
    {/* R */}
    <path d="M14 8 V52" />
    <path d="M14 8 H37 A11 11 0 0 1 37 30 H14" />
    <path d="M25 30 L50 52" />
    {/* E */}
    <path d="M66 8 V52" />
    <path d="M66 8 H106" />
    <path d="M66 30 H100" />
    <path d="M66 52 H106" />
  </>
);

/**
 * Recraft monogram — "RE" stacked above its 180° point-reflection,
 * a clean recreation of the brand mark. Swap for the official vector
 * by replacing this component or dropping an SVG in /public.
 */
export function Monogram({ className = "", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth={10}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="Recraft"
      className={className}
      {...props}
    >
      <g>{GLYPHS}</g>
      <g transform="rotate(180 60 60)">{GLYPHS}</g>
    </svg>
  );
}
