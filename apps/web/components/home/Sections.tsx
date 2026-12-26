import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { WorkItem } from "@/lib/assistant/types";
import { services } from "@/lib/site";
import { serviceIcons } from "@/lib/icons";
import { SectionHeader } from "@/components/site/SectionHeader";
import { CtaLink } from "@/components/site/CtaLink";
import { IconTile } from "@/components/site/IconTile";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import { ProcessSteps } from "./ProcessSteps";

const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "NestJS",
  "Flutter",
  "PostgreSQL",
  "AWS",
  "Docker",
  "Kubernetes",
  "Python",
  "Redis",
  "Sanity",
  "Tailwind CSS",
];

/** Endless, quiet row of the tools we build with. Pauses on hover; still for reduced motion. */
export function StackMarquee() {
  return (
    <section id="explore" aria-label="Technologies we use" className="scroll-mt-16 border-y border-border py-7">
      <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <ul className="flex w-max animate-marquee gap-12 pr-12 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[...stack, ...stack].map((t, i) => (
            <li
              key={i}
              aria-hidden={i >= stack.length || undefined}
              className="whitespace-nowrap font-mono text-sm uppercase tracking-wider text-fg-subtle"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Services as a bento grid: the flagship (AI) gets the big tile. */
export function ServicesBento() {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeader
          eyebrow="What we do"
          title="One team for the whole product."
          description="From the first sketch to the servers it runs on. Pick one service or hand us the lot."
          align="split"
        />
        <Reveal as="ul" stagger className="mt-14 grid gap-4 md:grid-cols-6">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.href];
            const big = i === 0;
            return (
              <li key={s.href} className={cn(big ? "md:col-span-6 lg:col-span-3 lg:row-span-2" : "md:col-span-3")}>
                <Link
                  href={s.href}
                  className={cn(
                    "card group relative flex h-full flex-col justify-between gap-10 overflow-hidden p-7 transition-colors duration-300 hover:bg-surface-hover",
                    big && "min-h-[300px] lg:p-9",
                  )}
                >
                  {big && (
                    <div
                      aria-hidden="true"
                      className="bg-dots absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_100%_0%,black,transparent_60%)]"
                    />
                  )}
                  <div className="relative flex items-start justify-between">
                    {Icon && <IconTile icon={Icon} size={big ? "lg" : "md"} />}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-5 text-fg-subtle transition-[transform,color] duration-300 group-hover:rotate-45 group-hover:text-fg"
                    />
                  </div>
                  <div className="relative">
                    <h3 className={cn("font-semibold tracking-tight text-fg", big ? "text-3xl md:text-4xl" : "text-xl")}>
                      {s.title}
                    </h3>
                    <p className={cn("mt-2 text-fg-muted", big ? "max-w-sm text-base md:text-lg" : "text-sm")}>{s.short}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

/** Recent case studies from the CMS. Hidden when there are none. */
export function SelectedWork({ items }: { items: WorkItem[] }) {
  const work = items.slice(0, 4);
  if (work.length === 0) return null;
  return (
    <section className="section-y border-t border-border bg-bg-subtle">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader eyebrow="Selected work" title="Shipped, live and in use." />
          <CtaLink href="/case-studies" variant="outline" arrow className="w-fit">
            All case studies
          </CtaLink>
        </div>
        <Reveal as="ul" stagger className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-2">
          {work.map((w, i) => (
            <li key={w.href} className={cn(i % 2 === 1 && "md:mt-16")}>
              <Link href={w.href} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-muted">
                  {w.image && (
                    <Image
                      src={w.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                    />
                  )}
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="label-mono text-fg-subtle">{[w.industry, w.category].filter(Boolean).join(" · ")}</p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-fg">{w.name}</h3>
                  </div>
                  <ArrowRight
                    aria-hidden="true"
                    className="mt-1 size-5 shrink-0 text-fg-subtle transition-transform duration-300 group-hover:translate-x-1 group-hover:text-fg"
                  />
                </div>
              </Link>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="section-y border-t border-border">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader
            eyebrow="How we work"
            title="Clear steps, no surprises."
            description="A fixed plan, a weekly demo and one point of contact from kick-off to launch, then we stay on to run it."
          />
          <CtaLink href="/get-quote" variant="solid" arrow className="mt-8">
            Get an estimate
          </CtaLink>
        </div>
        <ProcessSteps />
      </div>
    </section>
  );
}
