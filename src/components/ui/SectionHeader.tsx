import { cn } from "@/lib/cn";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  inverted?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  inverted = false,
  className,
}: SectionHeaderProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "max-w-2xl",
        isCentered && "mx-auto text-center",
        className,
      )}
    >
      <p
        className={cn(
          "mb-4 text-[11px] font-medium uppercase tracking-[0.26em]",
          inverted ? "text-moss" : "text-botanical",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "font-serif text-[clamp(1.875rem,4.2vw,3rem)] leading-[1.12] font-normal tracking-[-0.015em] text-balance",
          inverted ? "text-white" : "text-charcoal",
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            "mt-4 text-[clamp(0.9375rem,1.4vw,1rem)] leading-relaxed sm:mt-5",
            inverted ? "text-sage" : "text-charcoal-muted",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
