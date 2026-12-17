import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}

/** Small label above a section title ("Our services"). Not a heading. */
export function Eyebrow({ children, tone = "light", className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em]",
        tone === "light" ? "text-brand-ink" : "text-brand-soft",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-1.5 rounded-full",
          tone === "light" ? "bg-brand-ink" : "bg-brand-soft"
        )}
      />
      {children}
    </p>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center" | "split";
  className?: string;
  /** Heading level; sections are h2 by default. */
  as?: "h1" | "h2";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  className,
  as: Heading = "h2",
}: SectionHeaderProps) {
  const titleClass = cn(
    "font-display text-3xl font-semibold leading-[1.1] md:text-5xl",
    tone === "light" ? "text-navy-900" : "text-white"
  );
  const descClass = cn(
    "text-base leading-relaxed md:text-lg",
    tone === "light" ? "text-muted-foreground" : "text-slate-300"
  );

  if (align === "split") {
    return (
      <div
        className={cn(
          "grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-end md:gap-16",
          className
        )}
      >
        <div className="flex flex-col gap-4">
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
          <Heading className={titleClass}>{title}</Heading>
        </div>
        {description && <p className={descClass}>{description}</p>}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "mx-auto max-w-3xl items-center text-center",
        className
      )}
    >
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <Heading className={titleClass}>{title}</Heading>
      {description && (
        <p className={cn(descClass, "max-w-2xl")}>{description}</p>
      )}
    </div>
  );
}
