import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Eyebrow } from "./SectionHeader";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Link back to a parent page, shown above the eyebrow. */
  back?: { href: string; label: string };
  actions?: React.ReactNode;
  /** Right-hand column on large screens (facts, contact details, a summary card). */
  aside?: React.ReactNode;
  /** Full-width content under the header row (filters, search). */
  children?: React.ReactNode;
  className?: string;
}

/**
 * Header at the top of every inner page: big type on a quiet dot grid.
 * The title rises in word by word; the rest enters with a CSS stagger so
 * nothing waits on JavaScript.
 */
export function PageHero({ eyebrow, title, description, back, actions, aside, children, className }: PageHeroProps) {
  const plainTitle = typeof title === "string";
  const titleClass = "max-w-4xl text-4xl font-semibold leading-[1.02] text-fg sm:text-5xl md:text-6xl lg:text-7xl";

  return (
    <section className={cn("relative isolate overflow-hidden border-b border-border", className)}>
      <div
        aria-hidden="true"
        className="bg-dots absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute -top-48 right-[-10%] -z-10 size-[520px] rounded-full bg-brand opacity-[0.07] blur-[120px] dark:opacity-[0.12]"
      />
      <div className="container-page pb-14 pt-32 md:pb-20 md:pt-40">
        <div className={cn("grid gap-10", aside && "lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-end lg:gap-16")}>
          <div className="flex flex-col gap-5">
            {back && (
              <Link
                href={back.href}
                className="rise group inline-flex w-fit items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg"
              >
                <ArrowLeft aria-hidden="true" className="size-4 transition-transform motion-safe:group-hover:-translate-x-0.5" />
                {back.label}
              </Link>
            )}
            <Eyebrow className="rise">{eyebrow}</Eyebrow>
            {plainTitle ? (
              <SplitHeading as="h1" trigger="load" delay={0.1} className={titleClass}>
                {title}
              </SplitHeading>
            ) : (
              <h1 className={cn("rise", titleClass)} style={{ "--i": 1 } as React.CSSProperties}>
                {title}
              </h1>
            )}
            {description && (
              <p
                className="rise max-w-2xl text-base leading-relaxed text-fg-muted md:text-lg"
                style={{ "--i": 3 } as React.CSSProperties}
              >
                {description}
              </p>
            )}
            {actions && (
              <div className="rise mt-2 flex flex-wrap items-center gap-3" style={{ "--i": 4 } as React.CSSProperties}>
                {actions}
              </div>
            )}
          </div>
          {aside && (
            <div className="rise" style={{ "--i": 5 } as React.CSSProperties}>
              {aside}
            </div>
          )}
        </div>
        {children && (
          <div className="rise mt-10" style={{ "--i": 5 } as React.CSSProperties}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

/** Card for the PageHero aside. */
export function HeroPanel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("card p-6 shadow-[0_24px_48px_-32px_rgb(0_0_0/0.35)] md:p-7", className)}>{children}</div>;
}

/** Small mono label inside panels and cards. */
export function PanelLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("label-mono text-fg-subtle", className)}>{children}</p>;
}
