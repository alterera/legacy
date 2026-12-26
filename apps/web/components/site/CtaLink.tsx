import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Buttons and button-links. One red per screen: use "primary" for the main
 * action only; "solid" (black/white) and "outline" carry everything else.
 */
export type CtaVariant = "primary" | "solid" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const variants: Record<CtaVariant, string> = {
  primary: "bg-brand text-brand-fg hover:bg-brand-hover shadow-[inset_0_1px_0_0_rgb(255_255_255/0.18)]",
  solid: "bg-inverse text-inverse-fg hover:opacity-90",
  outline: "border border-border-strong bg-transparent text-fg hover:bg-muted",
  ghost: "text-fg-muted hover:bg-muted hover:text-fg",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[15px]",
};

export function ctaClass(variant: CtaVariant = "solid", size: Size = "md", className?: string) {
  return cn(
    "group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium",
    "transition-[background-color,color,opacity,transform,box-shadow] duration-200 ease-out-quart active:scale-[0.97]",
    "disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
    variants[variant],
    sizes[size],
    className,
  );
}

interface CtaLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: CtaVariant;
  size?: Size;
  arrow?: boolean;
  className?: string;
  external?: boolean;
}

export function CtaLink({ href, children, variant = "solid", size = "md", arrow = false, className, external }: CtaLinkProps) {
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight aria-hidden="true" className="transition-transform duration-200 motion-safe:group-hover:translate-x-0.5" />
      )}
    </>
  );
  const cls = ctaClass(variant, size, className);
  if (external || /^(mailto:|tel:|https?:)/.test(href)) {
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
