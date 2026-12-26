import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Clock } from "lucide-react";
import type { PortableTextBlock } from "@portabletext/react";
import Statics from "@/components/Statics";
import Collab from "@/components/Collab";
import { LazyVideo } from "@/components/LazyVideo";
import { PageHero, HeroPanel, PanelLabel } from "@/components/site/PageHero";
import { SectionHeader, Eyebrow } from "@/components/site/SectionHeader";
import { CtaLink } from "@/components/site/CtaLink";
import { IconTile } from "@/components/site/IconTile";
import { Reveal } from "@/components/motion/Reveal";
import { serviceIcons } from "@/lib/icons";
import { ctaClass } from "@/components/site/CtaLink";
import { RichText } from "@/components/site/RichText";
import { media } from "@/lib/media";
import { services as serviceLinks } from "@/lib/site";

type CarouselItem = { title: string; description: string; icon?: string; bgColor?: string };
type CoreService = { title: string; description: string; btnTitle?: string; btnUrl?: string; image?: string };
type WorkFlow = { icon?: string; title: string; description: string; timeline?: string };

export type ServiceData = {
  label: string;
  title: string;
  description?: string;
  services?: string[];
  whyChooseUs?: string;
  carouselItems?: CarouselItem[];
  coreServices?: CoreService[];
  howItWorks?: WorkFlow[];
  strategies?: { title?: string; heading?: string; richTextContent?: PortableTextBlock[] };
  visual?: { title?: string; description?: string };
  techStack?: {
    heading?: string;
    richTextContent?: PortableTextBlock[];
    stacks?: { image?: string; name: string }[];
  };
};

interface ServiceDetailProps {
  slug: string;
  serviceData: ServiceData;
}

export default function ServiceDetail({ slug, serviceData: s }: ServiceDetailProps) {
  const link = serviceLinks.find((l) => l.href === `/services/${slug}`);
  const features = s.services ?? [];
  const Icon = link ? serviceIcons[link.href] : undefined;

  return (
    <main id="main">
      <PageHero
        eyebrow={s.label || "Services"}
        title={s.title}
        description={s.description}
        back={{ href: "/#services", label: "All services" }}
        actions={
          <>
            <CtaLink href="/get-quote" variant="primary" arrow>
              Get a free estimate
            </CtaLink>
            <CtaLink href="/case-studies" variant="outline">
              See case studies
            </CtaLink>
          </>
        }
        aside={
          features.length > 0 && (
            <HeroPanel>
              <div className="flex items-center gap-4">
                {Icon && <IconTile icon={Icon} />}
                <PanelLabel>What&apos;s included</PanelLabel>
              </div>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-fg-muted">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" />
                    {f}
                  </li>
                ))}
              </ul>
            </HeroPanel>
          )
        }
      />

      {/* Why choose us */}
      {(s.whyChooseUs || s.carouselItems?.length) && (
        <section className="section-y">
          <div className="container-page">
            <SectionHeader
              eyebrow="Why Alterera"
              title="Why teams choose us."
              description={s.whyChooseUs}
              align="split"
            />
            {!!s.carouselItems?.length && (
              <Reveal as="ul" stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {s.carouselItems.map((item) => (
                  <li
                    key={item.title}
                    className="card flex flex-col gap-8 p-6"
                  >
                    {item.icon && (
                      <span className="grid size-11 place-items-center rounded-xl border border-border bg-neutral-50 dark:border-transparent dark:bg-neutral-100">
                        <Image src={item.icon} alt="" width={22} height={22} className="size-6 object-contain" />
                      </span>
                    )}
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-fg">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-fg-muted">{item.description}</p>
                    </div>
                  </li>
                ))}
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* What we deliver */}
      {!!s.coreServices?.length && (
        <section className="section-y border-t border-border bg-bg-subtle">
          <div className="container-page">
            <SectionHeader eyebrow="Solution features" title="What we deliver." />
            <div className="mt-14 flex flex-col gap-4">
              {s.coreServices.map((c, i) => (
                <Reveal
                  key={c.title}
                  className="card grid overflow-hidden md:grid-cols-2"
                >
                  <div className="flex flex-col justify-center gap-4 p-7 md:p-12">
                    <span className="font-mono text-sm text-brand-text">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-2xl font-semibold tracking-tight text-fg md:text-3xl">
                      {c.title}
                    </h3>
                    <p className="leading-relaxed text-fg-muted">{c.description}</p>
                    {c.btnUrl && (
                      <Link
                        href={c.btnUrl}
                        className={ctaClass("solid", "md", "mt-2 w-fit")}
                      >
                        {c.btnTitle || "Learn more"}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-4 transition-transform motion-safe:group-hover:rotate-45"
                        />
                      </Link>
                    )}
                  </div>
                  {c.image && (
                    <div className={`relative min-h-64 bg-muted ${i % 2 ? "md:order-first" : ""}`}>
                      <Image
                        src={c.image}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How it works */}
      {!!s.howItWorks?.length && (
        <section className="section-y border-t border-border">
          <div className="container-page">
            <SectionHeader
              eyebrow="How it works"
              title="A clear path from first call to launch."
              align="split"
              description="You see progress at every step, with a working version to review long before launch."
            />
            <Reveal as="ol" stagger className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {s.howItWorks.map((w, i) => (
                <li key={w.title} className="card relative flex flex-col gap-4 p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm text-fg-subtle">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {w.icon && (
                      <span className="grid size-11 place-items-center rounded-xl border border-border bg-neutral-50 dark:border-transparent dark:bg-neutral-100">
                      <Image src={w.icon} alt="" width={24} height={24} className="size-6 object-contain" />
                    </span>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-fg">{w.title}</h3>
                  <p className="flex-1 text-sm leading-relaxed text-fg-muted">{w.description}</p>
                  {w.timeline && (
                    <p className="inline-flex w-fit items-center gap-2 rounded-full bg-muted px-3 py-1 font-mono text-xs text-fg-muted">
                      <Clock aria-hidden="true" className="size-3.5" />
                      {w.timeline}
                    </p>
                  )}
                </li>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {/* Approach, visual and stack */}
      <section className="section-y border-t border-border bg-bg-subtle">
        <Reveal stagger className="container-page grid gap-4 lg:grid-cols-3">
          {s.strategies && (
            <div className="card flex flex-col gap-4 p-7">
              {s.strategies.title && <Eyebrow>{s.strategies.title}</Eyebrow>}
              {s.strategies.heading && (
                <h2 className="text-2xl font-semibold tracking-tight text-fg">{s.strategies.heading}</h2>
              )}
              <RichText value={s.strategies.richTextContent} className="text-[15px] md:text-[15px]" />
            </div>
          )}

          {s.visual && (
            <div className="relative isolate flex min-h-[360px] flex-col justify-end overflow-hidden rounded-3xl bg-neutral-950 p-7 text-white">
              <div aria-hidden="true" className="absolute inset-0 -z-20">
                <LazyVideo
                  src={media.industries.src}
                  poster={media.industries.poster}
                  className="absolute inset-0 h-full w-full object-cover grayscale"
                  mobileFallback
                />
              </div>
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/70 to-black/10" />
              {s.visual.title && (
                <h2 className="border-b border-white/15 pb-4 text-2xl font-semibold tracking-tight md:text-3xl">
                  {s.visual.title}
                </h2>
              )}
              {s.visual.description && <p className="pt-4 text-sm leading-relaxed text-white/75">{s.visual.description}</p>}
            </div>
          )}

          {s.techStack && (
            <div className="card flex flex-col gap-6 p-7">
              {!!s.techStack.stacks?.length && (
                <ul className="grid grid-cols-3 gap-3">
                  {s.techStack.stacks.map((t) => (
                    <li key={t.name} className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-bg p-3 text-center">
                      {t.image && (
                        <Image src={t.image} alt="" width={36} height={36} className="size-8 object-contain" />
                      )}
                      <span className="text-xs font-medium text-fg-muted">{t.name}</span>
                    </li>
                  ))}
                </ul>
              )}
              {s.techStack.heading && (
                <h2 className="text-2xl font-semibold tracking-tight text-fg">{s.techStack.heading}</h2>
              )}
              <RichText value={s.techStack.richTextContent} className="text-[15px] md:text-[15px]" />
            </div>
          )}
        </Reveal>
      </section>

      <Statics />
      <Collab />
    </main>
  );
}
