"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import Collab from "@/components/Collab";
import { cn } from "@/lib/utils";

export interface Blog {
  title: string;
  slug: string;
  author: string;
  publishedAt: string;
  excerpt: string;
  featuredImage: string;
  category: string;
  tags: string[];
  readingTime: number;
}

const ALL = "All";
const categories = [ALL, "Technology", "Business", "Development", "Design", "Marketing", "Industry Insights"];

const toSlug = (label: string) => label.toLowerCase().replace(/\s+/g, "-");
const toLabel = (slug: string) => slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, " ");

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" });
}

export default function BlogsClient({ blogs }: { blogs: Blog[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL);

  const q = query.trim().toLowerCase();
  const visible = blogs.filter(
    (b) =>
      (!q ||
        b.title.toLowerCase().includes(q) ||
        b.excerpt?.toLowerCase().includes(q) ||
        b.tags?.some((t) => t.toLowerCase().includes(q))) &&
      (category === ALL || b.category === toSlug(category))
  );
  const featured = !q && category === ALL ? visible[0] : undefined;
  const rest = featured ? visible.slice(1) : visible;

  return (
    <main id="main">
      <PageHero
        eyebrow="Blog"
        title="Insights & articles."
        description="Engineering notes, product thinking and practical guides from the Alterera team."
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
            <span className="sr-only">Search articles</span>
            <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles"
              className="h-11 w-full rounded-full border border-white/15 bg-white/[0.06] pl-11 pr-4 text-sm text-white placeholder:text-slate-400 focus-visible:border-brand focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/20"
            />
          </label>
        </div>
      </PageHero>

      <section className="bg-white py-14 md:py-20">
        <div className="container-page">
          <p className="sr-only" aria-live="polite">
            {visible.length} article{visible.length === 1 ? "" : "s"} shown
          </p>

          {visible.length === 0 && (
            <div className="rounded-3xl border border-dashed border-slate-300 px-6 py-20 text-center">
              <p className="font-display text-xl font-semibold text-navy-900">No articles found</p>
              <p className="mt-2 text-slate-600">Try another search or category.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory(ALL);
                }}
                className="mt-6 inline-flex min-h-11 items-center rounded-full border border-slate-300 px-5 text-sm font-semibold text-navy-800 hover:bg-slate-50"
              >
                Clear filters
              </button>
            </div>
          )}

          {featured && (
            <Link
              href={`/blogs/${featured.slug}`}
              className="group mb-10 grid overflow-hidden rounded-3xl border border-slate-200 bg-white transition-colors hover:border-slate-300 lg:grid-cols-2"
            >
              <div className="relative aspect-[16/10] bg-slate-100 lg:aspect-auto lg:min-h-[360px]">
                {featured.featuredImage && (
                  <Image
                    src={featured.featuredImage}
                    alt=""
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <div className="flex flex-col justify-center gap-4 p-7 md:p-10">
                <Meta blog={featured} />
                <h2 className="font-display text-2xl font-semibold leading-tight text-navy-900 md:text-4xl">
                  {featured.title}
                </h2>
                {featured.excerpt && <p className="line-clamp-3 text-slate-600 md:text-lg">{featured.excerpt}</p>}
                <span className="mt-2 inline-flex items-center gap-2 font-semibold text-brand-ink">
                  Read article
                  <ArrowUpRight aria-hidden="true" className="size-4 transition-transform motion-safe:group-hover:rotate-45" />
                </span>
              </div>
            </Link>
          )}

          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((b) => (
              <li key={b.slug}>
                <Link href={`/blogs/${b.slug}`} className="group flex h-full flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
                    {b.featuredImage && (
                      <Image
                        src={b.featuredImage}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col gap-3 px-1 pt-5">
                    <Meta blog={b} />
                    <h2 className="font-display text-xl font-semibold leading-snug text-navy-900 group-hover:underline group-hover:decoration-brand group-hover:decoration-2 group-hover:underline-offset-4">
                      {b.title}
                    </h2>
                    {b.excerpt && <p className="line-clamp-2 text-sm text-slate-600">{b.excerpt}</p>}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Collab />
    </main>
  );
}

function Meta({ blog }: { blog: Blog }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
      {blog.category && (
        <span className="rounded-full bg-brand/15 px-2.5 py-1 font-semibold text-brand-ink">{toLabel(blog.category)}</span>
      )}
      {blog.publishedAt && <time dateTime={blog.publishedAt}>{formatDate(blog.publishedAt)}</time>}
      {blog.readingTime ? <span>{blog.readingTime} min read</span> : null}
    </p>
  );
}
