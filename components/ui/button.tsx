import { cn } from "@/lib/utils";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0c0a09] disabled:opacity-60";

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-sm sm:text-base",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-brand-400 to-accent-500 text-slate-950 shadow-glow-sm hover:shadow-glow hover:-translate-y-0.5",
  secondary:
    "glass-strong text-slate-800 dark:text-white hover:-translate-y-0.5 hover:border-brand-500/50 dark:hover:border-brand-400/50",
  ghost:
    "text-slate-700 hover:text-brand-600 dark:text-slate-300 dark:hover:text-white",
};

/** Anchor-styled button used for CTAs and external links. */
export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a className={cn(base, sizes[size], variants[variant], className)} {...props}>
      {children}
    </a>
  );
}
