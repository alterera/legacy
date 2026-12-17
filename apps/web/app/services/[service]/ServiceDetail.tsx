import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Clock } from "lucide-react";
import type { PortableTextBlock } from "@portabletext/react";
import Statics from "@/components/Statics";
import Collab from "@/components/Collab";
import { LazyVideo } from "@/components/LazyVideo";
import { PageHero, HeroPanel } from "@/components/site/PageHero";
import { SectionHeader, Eyebrow } from "@/components/site/SectionHeader";
import { CtaLink } from "@/components/site/CtaLink";
import { Icon3D } from "@/components/site/Icon3D";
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

  return (
    <main id="main">
      <PageHero
        eyebrow={s.label || "Services"}
        title={s.title}
        description={s.description}
        back={{ href: "/#services", label: "All services" }}
        actions={
          <>
            <CtaLink href="/get-quote">Get a free estimate</CtaLink>
            <CtaLink href="/case-studies" variant="ghost-dark" arrow={false}>
              See case studies
            </CtaLink>
          </>
        }
        aside={
          features.length > 0 && (
            <HeroPanel>
              <div className="flex items-center gap-4">
                {link && <Icon3D name={link.icon} tone="dark" size="lg" interactive={false} priority />}
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-soft">
                  What&apos;s included
                </p>
              </div>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-soft" />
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
        <section className="bg-white py-16 md:py-24">
          <div className="container-page">
            <SectionHeader
              eyebrow="Why Alterera"
              title="Why teams choose us."
              description={s.whyChooseUs}
              align="split"
            />
            {!!s.carouselItems?.length && (
              <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {s.carouselItems.map((item) => (
                  <li
                    key={item.title}
                    className="flex flex-col gap-5 rounded-3xl border border-slate-200 bg-white p-6"
                  >
                    {item.icon && (
                      <span className="grid size-12 place-items-center rounded-[14px] bg-gradient-to-b from-white to-slate-100 shadow-[inset_0_1px_0_white,0_8px_20px_-12px_rgb(11_17_41/0.35)] ring-1 ring-slate-200/80">
                        <Image src={item.icon} alt="" width={26} height={26} className="size-6 object-contain" />
                      </span>
                    )}
                    <div>
                      <h3 className="font-display text-lg font-semibold text-navy-900">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {/* What we deliver */}
      {!!s.coreServices?.length && (
        <section className="bg-slate-50 py-16 md:py-24">
          <div className="container-page">
            <SectionHeader eyebrow="Solution features" title="What we deliver." />
            <div className="mt-12 flex flex-col gap-6">
              {s.coreServices.map((c, i) => (
                <article
                  key={c.title}
                  className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white md:grid-cols-2"
                >
                  <div className="flex flex-col justify-center gap-4 p-7 md:p-12">
                    <span className="font-display text-sm font-semibold text-brand-ink">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-navy-900 md:text-3xl">
                      {c.title}
                    </h3>
                    <p className="leading-relaxed text-slate-600">{c.description}</p>
                    {c.btnUrl && (
                      <Link
                        href={c.btnUrl}
                        className="group mt-2 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-navy-800 px-5 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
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
                    <div className={`relative min-h-64 bg-slate-100 ${i % 2 ? "md:order-first" : ""}`}>
                      <Image
                        src={c.image}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How it works */}
      {!!s.howItWorks?.length && (
        <section className="bg-white py-16 md:py-24">
          <div className="container-page">
            <SectionHeader
              eyebrow="How it works"
              title="A clear path from first call to launch."
              align="split"
              description="You see progress at every step, with a working version to review long before launch."
            />
            <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {s.howItWorks.map((w, i) => (
                <li key={w.title} className="relative flex flex-col gap-4 rounded-3xl border border-slate-200 p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl font-semibold text-slate-200">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {w.icon && (
                      <Image src={w.icon} alt="" width={32} height={32} className="size-8 object-contain" />
                    )}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-navy-900">{w.title}</h3>
                  <p className="flex-1 text-sm leading-relaxed text-slate-600">{w.description}</p>
                  {w.timeline && (
                    <p className="inline-flex w-fit items-center gap-2 rounded-full bg-brand/15 px-3 py-1 text-xs font-semibold text-brand-ink">
                      <Clock aria-hidden="true" className="size-3.5" />
                      {w.timeline}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Approach, visual and stack */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="container-page grid gap-5 lg:grid-cols-3">
          {s.strategies && (
            <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-7">
              {s.strategies.title && <Eyebrow>{s.strategies.title}</Eyebrow>}
              {s.strategies.heading && (
                <h2 className="font-display text-2xl font-semibold text-navy-900">{s.strategies.heading}</h2>
              )}
              <RichText value={s.strategies.richTextContent} className="text-[15px] md:text-[15px]" />
            </div>
          )}

          {s.visual && (
            <div className="relative isolate flex min-h-[360px] flex-col justify-end overflow-hidden rounded-3xl bg-navy-900 p-7 text-white">
              <div aria-hidden="true" className="absolute inset-0 -z-20">
                <LazyVideo
                  src={media.industries.src}
                  poster={media.industries.poster}
                  className="absolute inset-0 h-full w-full object-cover"
                  mobileFallback
                />
              </div>
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/10" />
              {s.visual.title && (
                <h2 className="border-b border-white/15 pb-4 font-display text-2xl font-semibold md:text-3xl">
                  {s.visual.title}
                </h2>
              )}
              {s.visual.description && <p className="pt-4 text-sm leading-relaxed text-slate-200">{s.visual.description}</p>}
            </div>
          )}

          {s.techStack && (
            <div className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-7">
              {!!s.techStack.stacks?.length && (
                <ul className="grid grid-cols-3 gap-3">
                  {s.techStack.stacks.map((t) => (
                    <li key={t.name} className="flex flex-col items-center gap-2 rounded-2xl bg-slate-50 p-3 text-center">
                      {t.image && (
                        <Image src={t.image} alt="" width={36} height={36} className="size-8 object-contain" />
                      )}
                      <span className="text-xs font-medium text-slate-700">{t.name}</span>
                    </li>
                  ))}
                </ul>
              )}
              {s.techStack.heading && (
                <h2 className="font-display text-2xl font-semibold text-navy-900">{s.techStack.heading}</h2>
              )}
              <RichText value={s.techStack.richTextContent} className="text-[15px] md:text-[15px]" />
            </div>
          )}
        </div>
      </section>

      <Statics />
      <Collab />
    </main>
  );
}
