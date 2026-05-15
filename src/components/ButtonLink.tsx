import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "sky";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-navy-900 text-white hover:bg-navy-800 focus-visible:ring-navy-900 border border-navy-900",
  secondary:
    "bg-white text-navy-900 border border-navy-200 hover:border-navy-400 hover:bg-stem-soft focus-visible:ring-navy-700",
  ghost:
    "border border-transparent bg-transparent text-navy-900 hover:border-navy-200 hover:bg-stem-soft/80 focus-visible:ring-stem-lilac",
  sky: "border border-stem-sky bg-stem-sky text-navy-950 hover:bg-white focus-visible:ring-stem-sky",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-none px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-stem-cream ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
