import { cn } from "@/lib/utils";
import { SplitHeading } from "@/components/motion/SplitHeading";

/** Small mono label above a title, with a red dot: the brand's quiet signature. Not a heading. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("label-mono inline-flex items-center gap-2 text-fg-muted", className)}>
      <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
      {children}
    </p>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center" | "split";
  className?: string;
  as?: "h1" | "h2";
  /** Word-by-word reveal on scroll. Only for plain-text titles. */
  animate?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  as = "h2",
  animate = true,
}: SectionHeaderProps) {
  const titleClass = "text-3xl font-semibold leading-[1.05] text-fg sm:text-4xl md:text-5xl";
  const Title = animate ? (
    <SplitHeading as={as} className={titleClass}>
      {title}
    </SplitHeading>
  ) : (
    (() => {
      const H = as;
      return <H className={titleClass}>{title}</H>;
    })()
  );
  const desc = description && <p className="text-base leading-relaxed text-fg-muted md:text-lg">{description}</p>;

  if (align === "split") {
    return (
      <div className={cn("grid gap-6 md:grid-cols-[1.15fr_1fr] md:items-end md:gap-16", className)}>
        <div className="flex flex-col gap-4">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          {Title}
        </div>
        {desc}
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-4", align === "center" && "mx-auto max-w-3xl items-center text-center", className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      {Title}
      {desc && <div className="max-w-2xl">{desc}</div>}
    </div>
  );
}
