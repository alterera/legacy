import Image from "next/image";
import { ArrowUpRight, Quote } from "lucide-react";
import type { PortableTextBlock } from "@portabletext/react";
import Statics from "@/components/Statics";
import Collab from "@/components/Collab";
import { PageHero, HeroPanel, PanelLabel } from "@/components/site/PageHero";
import { RichText } from "@/components/site/RichText";
import { InquiryForm } from "@/components/site/InquiryForm";

type CaseStudyData = {
  category?: string;
  name: string;
  description?: string;
  client?: string;
  industry?: string;
  techs?: { name: string; image?: string }[];
  image?: string;
  overview?: PortableTextBlock[];
  liveUrl?: string;
  clientLogo?: string;
  clientName?: string;
  clientPosition?: string;
  clientReview?: string;
};

interface CaseStudyDetailProps {
  portfolioData: CaseStudyData;
}

export default function CaseStudyDetail({ portfolioData: p }: CaseStudyDetailProps) {
  return (
    <main id="main">
      <PageHero
        eyebrow={p.category || "Case study"}
        title={p.name}
        description={p.description}
        back={{ href: "/case-studies", label: "All case studies" }}
        aside={
          <HeroPanel>
            <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {p.client && (
                <div>
                  <dt><PanelLabel>Client</PanelLabel></dt>
                  <dd className="mt-1.5 text-lg font-medium text-fg">{p.client}</dd>
                </div>
              )}
              {p.industry && (
                <div>
                  <dt><PanelLabel>Industry</PanelLabel></dt>
                  <dd className="mt-1.5 text-lg font-medium text-fg">{p.industry}</dd>
                </div>
              )}
              {!!p.techs?.length && (
                <div className="sm:col-span-2 lg:col-span-1">
                  <dt><PanelLabel>Technologies</PanelLabel></dt>
                  <dd className="mt-2.5 flex flex-wrap gap-2">
                    {p.techs.map((t) => (
                      <span
                        key={t.name}
                        className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-fg-muted"
                      >
                        {t.image && <Image src={t.image} alt="" width={16} height={16} className="size-4 object-contain" />}
                        {t.name}
                      </span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </HeroPanel>
        }
      />

      <section className="py-14 md:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14">
          <article className="min-w-0">
            {p.image && (
              <div className="overflow-hidden rounded-3xl border border-border bg-muted">
                <Image
                  src={p.image}
                  alt={`${p.name} screenshot`}
                  width={1600}
                  height={1000}
                  sizes="(max-width: 1024px) 100vw, 760px"
                  priority
                  className="h-auto w-full"
                />
              </div>
            )}
            <RichText value={p.overview} className="mt-10 max-w-3xl" />
          </article>

          <aside className="flex flex-col gap-5 lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <h2 className="text-xl font-semibold tracking-tight text-fg">Want something similar?</h2>
              <p className="mt-1 text-sm text-fg-muted">Tell us about your project and we’ll get back to you.</p>
              <div className="mt-5">
                <InquiryForm
                  formType="Case Study Detail Form"
                  projectName={p.name}
                  projectCategory={p.category}
                  submitLabel="Let's talk"
                />
              </div>
            </div>

            {p.liveUrl && (
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-14 items-center justify-between rounded-2xl border border-border bg-surface px-5 font-medium text-fg transition-colors hover:bg-surface-hover"
              >
                Visit the live product
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-5 text-fg-subtle transition-transform motion-safe:group-hover:rotate-45"
                />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}

            {p.clientReview && (
              <figure className="rounded-3xl bg-inverse p-6 text-inverse-fg">
                <Quote aria-hidden="true" className="size-6 text-brand" />
                <blockquote className="mt-3 leading-relaxed text-inverse-fg/85">
                  &ldquo;{p.clientReview}&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-inverse-fg/15 pt-5">
                  {p.clientLogo && (
                    <span className="grid h-10 w-20 shrink-0 place-items-center rounded-lg bg-white p-1.5">
                      <Image src={p.clientLogo} alt="" width={80} height={40} className="max-h-full w-auto object-contain" />
                    </span>
                  )}
                  <span>
                    {p.clientName && <span className="block font-semibold">{p.clientName}</span>}
                    {p.clientPosition && <span className="block text-sm text-inverse-fg/60">{p.clientPosition}</span>}
                  </span>
                </figcaption>
              </figure>
            )}
          </aside>
        </div>
      </section>

      <Statics />
      <Collab />
    </main>
  );
}
