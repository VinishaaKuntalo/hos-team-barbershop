import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.14em] transition-all duration-300 ease-out";

const variants: Record<Variant, string> = {
  primary: "bg-brick text-paper hover:bg-brick-light hover:-translate-y-0.5",
  secondary:
    "bg-transparent text-paper border border-paper/50 hover:border-paper hover:bg-paper/10",
  ghost:
    "bg-transparent text-ink border border-ink/30 hover:border-ink hover:bg-ink/5",
};

export function ButtonLink({
  href,
  variant = "primary",
  children,
  className = "",
  ...rest
}: {
  href: string;
  variant?: Variant;
  children: ReactNode;
} & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a href={href} className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </a>
  );
}

export function Button({
  variant = "primary",
  children,
  className = "",
  ...rest
}: {
  variant?: Variant;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}
