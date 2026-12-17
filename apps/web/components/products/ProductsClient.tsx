"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import Collab from "@/components/Collab";
import { PageHero } from "@/components/site/PageHero";
import { cn } from "@/lib/utils";

export interface Product {
  category: string;
  industry: string;
  image: string;
  name: string;
  slug: string;
  techs: { name: string }[];
}

const ALL = "All";

export default function ProductsClient({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL);

  // Filters come from the products themselves, so new categories appear automatically.
  const categories = useMemo(
    () => [ALL, ...Array.from(new Set(products.map((p) => p.category).filter(Boolean))).sort()],
    [products]
  );

  const q = query.trim().toLowerCase();
  const visible = products.filter(
    (p) =>
      (!q || p.name.toLowerCase().includes(q) || p.industry?.toLowerCase().includes(q)) &&
      (category === ALL || p.category === category)
  );

  return (
    <main id="main">
      <PageHero
        eyebrow="Products"
        title="Ready-made software, set up for you."
        description="Proven products we install, configure and support for your team."
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={cn(
                  "min-h-10 rounded-full border px-4 text-sm font-medium transition-colors",
                  category === c
                    ? "border-brand bg-brand text-navy-950"
                    : "border-white/15 text-slate-200 hover:border-white/30 hover:bg-white/10"
                )}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="relative block w-full lg:w-80">
            <span className="sr-only">Search products</span>
            <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products"
              className="h-11 w-full rounded-full border border-white/15 bg-white/[0.06] pl-11 pr-4 text-sm text-white placeholder:text-slate-400 focus-visible:border-brand focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/20"
            />
          </label>
        </div>
      </PageHero>

      <section className="bg-white py-14 md:py-20">
        <div className="container-page">
          <p className="sr-only" aria-live="polite">
            {visible.length} product{visible.length === 1 ? "" : "s"} shown
          </p>
          {visible.length === 0 ? (
            <p className="rounded-3xl border border-dashed border-slate-300 px-6 py-20 text-center text-slate-600">
              No products match your search.
            </p>
          ) : (
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}`} className="group flex h-full flex-col">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
                      {p.image && (
                        <Image
                          src={p.image}
                          alt=""
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                        />
                      )}
                    </div>
                    <div className="flex items-start justify-between gap-4 px-1 pt-5">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-ink">
                          {[p.category, p.industry].filter(Boolean).join(" · ")}
                        </p>
                        <h2 className="mt-1.5 font-display text-xl font-semibold text-navy-900">{p.name}</h2>
                      </div>
                      <span className="grid size-10 shrink-0 place-items-center rounded-full border border-slate-200 text-navy-800 transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-navy-950">
                        <ArrowUpRight aria-hidden="true" className="size-4" />
                      </span>
                    </div>
                    {!!p.techs?.length && (
                      <ul className="flex flex-wrap gap-1.5 px-1 pt-3">
                        {p.techs.slice(0, 4).map((t) => (
                          <li key={t.name} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                            {t.name}
                          </li>
                        ))}
                      </ul>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <Collab />
    </main>
  );
}
