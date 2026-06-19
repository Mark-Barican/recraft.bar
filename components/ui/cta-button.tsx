import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
  showArrow?: boolean;
  className?: string;
};

export function CtaButton({
  href,
  children,
  variant = "primary",
  external = false,
  showArrow = false,
  className = "",
}: Props) {
  const base =
    "group/btn inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-[11px] font-medium uppercase tracking-[0.2em] transition-all duration-300";
  const look =
    variant === "primary"
      ? "bg-cream text-ink hover:bg-white hover:-translate-y-0.5 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.9)]"
      : "border border-cream/25 text-cream hover:border-cream/60 hover:bg-cream/5";
  const ext = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <a href={href} className={`${base} ${look} ${className}`} {...ext}>
      {children}
      {showArrow && (
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
      )}
    </a>
  );
}
