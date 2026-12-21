import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionTone = "chalk" | "white" | "sage" | "botanical" | "charcoal";

interface SectionProps {
  id?: string;
  tone?: SectionTone;
  className?: string;
  children: ReactNode;
  compact?: boolean;
}

const TONE_CLASSES: Record<SectionTone, string> = {
  chalk: "bg-chalk text-charcoal",
  white: "bg-white text-charcoal",
  sage: "bg-sage/45 text-charcoal",
  botanical: "bg-botanical text-chalk",
  charcoal: "bg-charcoal text-chalk",
};

export function Section({
  id,
  tone = "chalk",
  className,
  children,
  compact = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        TONE_CLASSES[tone],
        compact
          ? "py-[var(--space-section-y-compact)]"
          : "py-[var(--space-section-y)]",
        className,
      )}
    >
      {children}
    </section>
  );
}
