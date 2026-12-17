import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Eyebrow } from "./SectionHeader";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Link back to a parent page, shown above the eyebrow. */
  back?: { href: string; label: string };
  /** Buttons under the description. */
  actions?: React.ReactNode;
  /** Right-hand column on large screens (facts, contact details, a summary card). */
  aside?: React.ReactNode;
  /** Full-width content under the header row (filters, chips). */
  children?: React.ReactNode;
  className?: string;
}

/** Navy header used at the top of every inner page. */
export function PageHero({
  eyebrow,
  title,
  description,
  back,
  actions,
  aside,
  children,
  className,
}: PageHeroProps) {
  return (
    <section className={cn("relative isolate overflow-hidden bg-navy-800 text-white", className)}>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -z-10 h-[420px] w-[800px] -translate-x-1/2 rounded-full bg-brand/20 blur-[120px]"
      />
      <div className="container-page pb-14 pt-28 md:pb-16 md:pt-32">
        <div
          className={cn(
            "grid gap-10",
            aside && "lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-16"
          )}
        >
          <div className="flex flex-col gap-5">
            {back && (
              <Link
                href={back.href}
                className="group inline-flex w-fit items-center gap-2 rounded-full text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                <ArrowLeft
                  aria-hidden="true"
                  className="size-4 transition-transform motion-safe:group-hover:-translate-x-0.5"
                />
                {back.label}
              </Link>
            )}
            <Eyebrow tone="dark">{eyebrow}</Eyebrow>
            <h1 className="max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.05] md:text-6xl">
              {title}
            </h1>
            {description && (
              <p className="max-w-2xl text-pretty text-base leading-relaxed text-slate-300 md:text-lg">
                {description}
              </p>
            )}
            {actions && <div className="mt-2 flex flex-wrap items-center gap-3">{actions}</div>}
          </div>
          {aside && <div>{aside}</div>}
        </div>
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}

/** Glass card for the PageHero aside. */
export function HeroPanel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm md:p-7",
        className
      )}
    >
      {children}
    </div>
  );
}
