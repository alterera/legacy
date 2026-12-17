import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "light" | "ghost-dark" | "ghost-light" | "navy";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-navy-950 hover:bg-brand-hover shadow-[0_8px_24px_-8px_rgb(68_217_117/0.55)]",
  navy: "bg-navy-800 text-white hover:bg-navy-700",
  light: "bg-white text-navy-800 hover:bg-slate-100",
  "ghost-dark":
    "border border-white/20 text-white hover:bg-white/10 hover:border-white/40",
  "ghost-light":
    "border border-slate-300 text-navy-800 hover:bg-slate-100 hover:border-slate-400",
};

interface CtaLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}

/** Pill-shaped call-to-action link used across the site. */
export function CtaLink({
  href,
  children,
  variant = "primary",
  arrow = true,
  className,
}: CtaLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-200",
        variants[variant],
        className
      )}
    >
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </Link>
  );
}
