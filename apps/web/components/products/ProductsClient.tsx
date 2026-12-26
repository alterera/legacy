"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import Collab from "@/components/Collab";
import { PageHero } from "@/components/site/PageHero";
import { FilterChips } from "@/components/site/FilterChips";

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
          <FilterChips label="Filter by category" options={categories} value={category} onChange={setCategory} />
          <label className="relative block w-full lg:w-80">
            <span className="sr-only">Search products</span>
            <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-fg-subtle" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products"
              className="h-11 w-full rounded-full border border-border bg-surface pl-11 pr-4 text-base text-fg placeholder:text-fg-subtle transition-[border-color,box-shadow] focus-visible:border-fg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-fg/10 sm:text-sm"
            />
          </label>
        </div>
      </PageHero>

      <section className="py-14 md:py-20">
        <div className="container-page">
          <p className="sr-only" aria-live="polite">
            {visible.length} product{visible.length === 1 ? "" : "s"} shown
          </p>
          {visible.length === 0 ? (
            <p className="rounded-3xl border border-dashed border-border-strong px-6 py-20 text-center text-fg-muted">
              No products match your search.
            </p>
          ) : (
            <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((p, i) => (
                <li key={p.slug} className="motion-safe:animate-fade-up" style={{ animationDelay: `${Math.min(i, 6) * 60}ms` }}>
                  <Link href={`/products/${p.slug}`} className="group flex h-full flex-col">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-border bg-muted">
                      {p.image && (
                        <Image
                          src={p.image}
                          alt=""
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-700 ease-out-expo motion-safe:group-hover:scale-[1.03]"
                        />
                      )}
                    </div>
                    <div className="flex items-start justify-between gap-4 px-1 pt-5">
                      <div>
                        <p className="label-mono text-fg-subtle">
                          {[p.category, p.industry].filter(Boolean).join(" · ")}
                        </p>
                        <h2 className="mt-2 text-xl font-semibold tracking-tight text-fg">{p.name}</h2>
                      </div>
                      <span className="grid size-10 shrink-0 place-items-center rounded-full border border-border text-fg transition-[background-color,border-color,color,transform] duration-300 group-hover:rotate-45 group-hover:border-fg group-hover:bg-fg group-hover:text-bg">
                        <ArrowUpRight aria-hidden="true" className="size-4" />
                      </span>
                    </div>
                    {!!p.techs?.length && (
                      <ul className="flex flex-wrap gap-1.5 px-1 pt-3">
                        {p.techs.slice(0, 4).map((t) => (
                          <li key={t.name} className="rounded-full border border-border px-2.5 py-1 text-xs text-fg-muted">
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
