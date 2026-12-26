"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { FilterChips } from "@/components/site/FilterChips";
import { ctaClass } from "@/components/site/CtaLink";
import Collab from "@/components/Collab";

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
          <FilterChips label="Filter by category" options={categories} value={category} onChange={setCategory} />
          <label className="relative block w-full lg:w-80">
            <span className="sr-only">Search articles</span>
            <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-fg-subtle" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles"
              className="h-11 w-full rounded-full border border-border bg-surface pl-11 pr-4 text-base text-fg placeholder:text-fg-subtle transition-[border-color,box-shadow] focus-visible:border-fg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-fg/10 sm:text-sm"
            />
          </label>
        </div>
      </PageHero>

      <section className="py-14 md:py-20">
        <div className="container-page">
          <p className="sr-only" aria-live="polite">
            {visible.length} article{visible.length === 1 ? "" : "s"} shown
          </p>

          {visible.length === 0 && (
            <div className="rounded-3xl border border-dashed border-border-strong px-6 py-20 text-center">
              <p className="text-xl font-semibold tracking-tight text-fg">No articles found</p>
              <p className="mt-2 text-fg-muted">Try another search or category.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory(ALL);
                }}
                className={ctaClass("outline", "md", "mt-6")}
              >
                Clear filters
              </button>
            </div>
          )}

          {featured && (
            <Link
              href={`/blogs/${featured.slug}`}
              className="card group mb-14 grid overflow-hidden transition-colors hover:bg-surface-hover lg:grid-cols-2"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-muted lg:aspect-auto lg:min-h-[380px]">
                {featured.featuredImage && (
                  <Image
                    src={featured.featuredImage}
                    alt=""
                    fill
                    preload
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <div className="flex flex-col justify-center gap-4 p-7 md:p-10">
                <Meta blog={featured} />
                <h2 className="text-2xl font-semibold leading-tight tracking-tight text-fg md:text-4xl">
                  {featured.title}
                </h2>
                {featured.excerpt && <p className="line-clamp-3 text-fg-muted md:text-lg">{featured.excerpt}</p>}
                <span className="mt-2 inline-flex items-center gap-2 font-medium text-fg">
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
                  <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-border bg-muted">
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
                    <h2 className="text-xl font-semibold leading-snug tracking-tight text-fg decoration-brand decoration-2 underline-offset-4 group-hover:underline">
                      {b.title}
                    </h2>
                    {b.excerpt && <p className="line-clamp-2 text-sm text-fg-muted">{b.excerpt}</p>}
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
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-fg-subtle">
      {blog.category && (
        <span className="rounded-full border border-border px-2.5 py-1 font-medium text-fg-muted">{toLabel(blog.category)}</span>
      )}
      {blog.publishedAt && <time dateTime={blog.publishedAt}>{formatDate(blog.publishedAt)}</time>}
      {blog.readingTime ? <span>{blog.readingTime} min read</span> : null}
    </p>
  );
}
