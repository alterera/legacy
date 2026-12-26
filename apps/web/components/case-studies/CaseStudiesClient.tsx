"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Collab from "@/components/Collab";
import { PageHero } from "@/components/site/PageHero";
import { FilterChips } from "@/components/site/FilterChips";

export interface CaseStudy {
  category?: string;
  industry?: string;
  image?: string;
  name: string;
  slug: string;
  techs?: { name: string }[];
}

const ALL = "All";

export default function CaseStudiesClient({ studies }: { studies: CaseStudy[] }) {
  const [filter, setFilter] = useState(ALL);

  // Filters come from the content itself, so new industries appear automatically.
  const industries = useMemo(
    () => [ALL, ...Array.from(new Set(studies.map((s) => s.industry).filter(Boolean) as string[])).sort()],
    [studies],
  );
  const visible = filter === ALL ? studies : studies.filter((s) => s.industry === filter);

  return (
    <main id="main">
      <PageHero
        eyebrow="Case studies"
        title="Real products, built and launched."
        description="How we plan, design and ship software for schools, retailers, fintech and growing businesses."
      >
        <FilterChips label="Filter by industry" options={industries} value={filter} onChange={setFilter} />
      </PageHero>

      <section className="py-14 md:py-20">
        <div className="container-page">
          <p className="sr-only" aria-live="polite">
            {visible.length} case {visible.length === 1 ? "study" : "studies"} shown
          </p>

          <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2">
            {visible.map((s, i) => (
              <li key={s.slug} className="motion-safe:animate-fade-up" style={{ animationDelay: `${Math.min(i, 6) * 60}ms` }}>
                <Link href={`/case-studies/${s.slug}`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-border bg-muted">
                    {s.image && (
                      <Image
                        src={s.image}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="label-mono text-fg-subtle">{[s.industry, s.category].filter(Boolean).join(" · ")}</p>
                      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-fg">{s.name}</h2>
                    </div>
                    <span className="mt-1 grid size-10 shrink-0 place-items-center rounded-full border border-border text-fg transition-[background-color,border-color,color,transform] duration-300 group-hover:rotate-45 group-hover:border-fg group-hover:bg-fg group-hover:text-bg">
                      <ArrowUpRight className="size-5" aria-hidden="true" />
                    </span>
                  </div>
                  {s.techs && s.techs.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {s.techs.map((t) => (
                        <li key={t.name} className="rounded-full border border-border px-3 py-1 text-xs text-fg-muted">
                          {t.name}
                        </li>
                      ))}
                    </ul>
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {visible.length === 0 && <p className="mt-10 text-fg-muted">No case studies in this industry yet.</p>}
        </div>
      </section>

      <Collab />
    </main>
  );
}
