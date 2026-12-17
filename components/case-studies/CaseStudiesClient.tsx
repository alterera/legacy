"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Collab from "@/components/Collab";
import { Eyebrow } from "@/components/site/SectionHeader";
import { cn } from "@/lib/utils";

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
    [studies]
  );
  const visible = filter === ALL ? studies : studies.filter((s) => s.industry === filter);

  return (
    <main id="main">
      {/* Header */}
      <section className="relative isolate overflow-hidden bg-navy-800 text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div aria-hidden="true" className="absolute -top-40 left-1/2 -z-10 h-[420px] w-[800px] -translate-x-1/2 rounded-full bg-brand/25 blur-[120px]" />
        <div className="container-page flex flex-col gap-5 pb-14 pt-28 md:pb-16 md:pt-32">
          <Eyebrow tone="dark">Case studies</Eyebrow>
          <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] md:text-6xl">
            Real products, built and launched.
          </h1>
          <p className="max-w-2xl text-base text-slate-300 md:text-lg">
            How we plan, design and ship software for schools, retailers, fintech and
            growing businesses.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-page">
          <div role="group" aria-label="Filter by industry" className="flex flex-wrap gap-2">
            {industries.map((i) => (
              <button
                key={i}
                type="button"
                onClick={() => setFilter(i)}
                aria-pressed={filter === i}
                className={cn(
                  "min-h-10 rounded-full border px-4 text-sm font-medium transition-colors",
                  filter === i
                    ? "border-navy-800 bg-navy-800 text-white"
                    : "border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50"
                )}
              >
                {i}
              </button>
            ))}
          </div>

          <p className="sr-only" aria-live="polite">
            {visible.length} case {visible.length === 1 ? "study" : "studies"} shown
          </p>

          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {visible.map((s) => (
              <li key={s.slug}>
                <Link href={`/case-studies/${s.slug}`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
                    {s.image && (
                      <Image
                        src={s.image}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-500">
                        {[s.industry, s.category].filter(Boolean).join(" · ")}
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-semibold text-navy-900">{s.name}</h2>
                    </div>
                    <span className="mt-1 grid size-10 shrink-0 place-items-center rounded-full border border-slate-300 text-navy-900 transition-colors group-hover:border-brand group-hover:bg-brand">
                      <ArrowUpRight className="size-5" aria-hidden="true" />
                    </span>
                  </div>
                  {s.techs && s.techs.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {s.techs.map((t) => (
                        <li key={t.name} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                          {t.name}
                        </li>
                      ))}
                    </ul>
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {visible.length === 0 && (
            <p className="mt-10 text-slate-600">No case studies in this industry yet.</p>
          )}
        </div>
      </section>

      <Collab />
    </main>
  );
}
