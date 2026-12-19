import { cn } from "@/lib/cn";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ variant = "dark", className }: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <span className={cn("inline-flex items-center gap-3.5", className)}>
      <svg
        width="34"
        height="24"
        viewBox="0 0 34 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={cn(
          "h-6 w-auto shrink-0 transition-colors duration-300",
          isLight ? "text-white" : "text-botanical",
        )}
      >
        <rect
          x="0.75"
          y="0.75"
          width="32.5"
          height="22.5"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />
        <path
          d="M14.5 7.2C14.5 5.8 13.1 5 11.3 5C9.4 5 8 5.9 8 7.3C8 8.8 9.4 9.4 11.4 9.9C13.5 10.4 15 11.2 15 13C15 14.7 13.4 15.8 11.2 15.8C9.1 15.8 7.7 14.8 7.6 13.3"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="square"
        />
        <path
          d="M26 8.2C26 6.8 24.6 6 22.8 6C20.9 6 19.5 6.9 19.5 8.3C19.5 9.8 20.9 10.4 22.9 10.9C25 11.4 26.5 12.2 26.5 14C26.5 15.7 24.9 16.8 22.7 16.8C20.6 16.8 19.2 15.8 19.1 14.3"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="square"
        />
      </svg>

      <span
        className={cn(
          "font-serif text-sm tracking-[0.22em] uppercase transition-colors duration-300 sm:text-base",
          isLight ? "text-white" : "text-charcoal",
        )}
      >
        The Space Studio
      </span>
    </span>
  );
}
