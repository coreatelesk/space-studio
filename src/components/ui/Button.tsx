import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "outline" | "inverted" | "moss" | "ghost";

interface BaseProps {
  variant?: ButtonVariant;
  withArrow?: boolean;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-botanical text-white border border-botanical hover:bg-forest hover:border-forest",
  outline:
    "bg-transparent text-charcoal border border-charcoal/25 hover:border-botanical hover:text-botanical",
  inverted:
    "bg-white text-botanical border border-white hover:bg-chalk hover:border-chalk",
  moss:
    "bg-moss text-charcoal border border-moss hover:bg-white hover:border-white",
  ghost:
    "bg-transparent text-current border border-transparent hover:text-botanical",
};

const BASE_CLASSES =
  "group inline-flex min-h-[44px] items-center justify-center gap-3 rounded-md px-6 py-3 font-sans text-[length:var(--text-button)] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-botanical cursor-pointer";

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    withArrow: _withArrow,
    className,
    children,
    ...rest
  } = props;
  void _withArrow;
  const classes = cn(BASE_CLASSES, VARIANT_CLASSES[variant], className);

  const content = <span>{children}</span>;

  if (typeof props.href === "string") {
    const { href, ...linkRest } = rest as Omit<LinkButtonProps, keyof BaseProps>;
    return (
      <Link href={href} className={classes} {...linkRest}>
        {content}
      </Link>
    );
  }

  const buttonRest = rest as Omit<NativeButtonProps, keyof BaseProps>;
  return (
    <button type={buttonRest.type ?? "button"} className={classes} {...buttonRest}>
      {content}
    </button>
  );
}
