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
          "text-eyebrow mb-4",
          inverted ? "text-moss" : "text-botanical",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "font-serif text-section-title",
          inverted ? "text-white" : "text-charcoal",
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            "text-body mt-4 max-w-[58ch] sm:mt-5",
            isCentered && "mx-auto",
            inverted ? "text-sage" : "text-charcoal-muted",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
