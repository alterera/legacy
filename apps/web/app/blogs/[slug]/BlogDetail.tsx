"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { PortableTextBlock } from "@portabletext/react";
import { PageHero } from "@/components/site/PageHero";
import { RichText, blockText, headingId } from "@/components/site/RichText";
import { inputClass } from "@/components/site/Field";
import { formatDate } from "@/components/blogs/BlogsClient";
import { cn } from "@/lib/utils";

interface BlogData {
  title: string;
  slug: string;
  author: string;
  publishedAt: string;
  excerpt: string;
  featuredImage: string;
  content: PortableTextBlock[];
  category: string;
  tags: string[];
  readingTime: number;
}

interface RelatedBlog {
  title: string;
  slug: string;
  featuredImage: string;
  publishedAt: string;
  excerpt: string;
}

interface BlogDetailProps {
  blogData: BlogData;
  relatedBlogs: RelatedBlog[];
  prevBlog: { title: string; slug: string } | null;
  nextBlog: { title: string; slug: string } | null;
}

const toLabel = (slug: string) => slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, " ");

export default function BlogDetail({ blogData: b, relatedBlogs, prevBlog, nextBlog }: BlogDetailProps) {
  const [active, setActive] = useState("");
  const [pending, setPending] = useState(false);
  const form = useForm<{ email: string }>({ defaultValues: { email: "" } });
  const emailError = form.formState.errors.email?.message;

  const toc = useMemo(
    () =>
      (b.content ?? [])
        .filter((blk) => blk._type === "block" && ["h1", "h2", "h3"].includes(blk.style ?? ""))
        .map((blk) => {
          const text = blockText(blk);
          return { id: headingId(text), text, level: blk.style === "h3" ? 3 : 2 };
        })
        .filter((i) => i.text),
    [b.content]
  );

  // Highlight the heading currently at the top of the viewport.
  useEffect(() => {
    if (!toc.length) return;
    const els = toc.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-96px 0px -70% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [toc]);

  const subscribe = async ({ email }: { email: string }) => {
    try {
      setPending(true);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Newsletter Subscriber",
          email,
          message: "Newsletter subscription request",
          formType: "Newsletter Subscription",
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      toast.success("You're subscribed. Thanks for reading!");
      form.reset();
    } catch (error) {
      console.error("Error subscribing:", error);
      toast.error("Couldn't subscribe you. Please try again.");
    } finally {
      setPending(false);
    }
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: b.title,
    description: b.excerpt,
    image: b.featuredImage,
    datePublished: b.publishedAt,
    author: { "@type": "Person", name: b.author },
    publisher: {
      "@type": "Organization",
      name: "Alterera Networks",
      logo: { "@type": "ImageObject", url: "https://alterera.net/logo-black.svg" },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `https://alterera.net/blogs/${b.slug}` },
    articleSection: b.category,
    keywords: b.tags?.join(", ") || "",
  };

  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <PageHero
        eyebrow={b.category ? toLabel(b.category) : "Article"}
        title={b.title}
        description={b.excerpt}
        back={{ href: "/blogs", label: "All articles" }}
      >
        <dl className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
          {b.author && (
            <div>
              <dt className="text-slate-400">Written by</dt>
              <dd className="mt-0.5 font-semibold">{b.author}</dd>
            </div>
          )}
          {b.publishedAt && (
            <div>
              <dt className="text-slate-400">Published</dt>
              <dd className="mt-0.5 font-semibold">
                <time dateTime={b.publishedAt}>{formatDate(b.publishedAt)}</time>
              </dd>
            </div>
          )}
          {b.readingTime ? (
            <div>
              <dt className="text-slate-400">Reading time</dt>
              <dd className="mt-0.5 font-semibold">{b.readingTime} min</dd>
            </div>
          ) : null}
        </dl>
      </PageHero>

      <section className="bg-white py-14 md:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
          <article className="min-w-0">
            {b.featuredImage && (
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
                <Image
                  src={b.featuredImage}
                  alt=""
                  width={1600}
                  height={900}
                  priority
                  sizes="(max-width: 1024px) 100vw, 820px"
                  className="h-auto w-full"
                />
              </div>
            )}

            <RichText value={b.content} anchors className="mx-auto mt-10 max-w-[68ch]" />

            {!!b.tags?.length && (
              <ul className="mx-auto mt-10 flex max-w-[68ch] flex-wrap gap-2" aria-label="Tags">
                {b.tags.map((t) => (
                  <li key={t} className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
                    #{t}
                  </li>
                ))}
              </ul>
            )}

            {(prevBlog || nextBlog) && (
              <nav aria-label="More articles" className="mx-auto mt-12 grid max-w-[68ch] gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2">
                {prevBlog ? (
                  <Link
                    href={`/blogs/${prevBlog.slug}`}
                    className="group flex flex-col gap-1 rounded-2xl border border-slate-200 p-5 transition-colors hover:border-slate-300 hover:bg-slate-50"
                  >
                    <span className="inline-flex items-center gap-1.5 text-sm text-slate-500">
                      <ArrowLeft aria-hidden="true" className="size-4" /> Previous
                    </span>
                    <span className="font-semibold text-navy-900">{prevBlog.title}</span>
                  </Link>
                ) : (
                  <span />
                )}
                {nextBlog && (
                  <Link
                    href={`/blogs/${nextBlog.slug}`}
                    className="group flex flex-col items-end gap-1 rounded-2xl border border-slate-200 p-5 text-right transition-colors hover:border-slate-300 hover:bg-slate-50"
                  >
                    <span className="inline-flex items-center gap-1.5 text-sm text-slate-500">
                      Next <ArrowRight aria-hidden="true" className="size-4" />
                    </span>
                    <span className="font-semibold text-navy-900">{nextBlog.title}</span>
                  </Link>
                )}
              </nav>
            )}
          </article>

          <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
            {toc.length > 0 && (
              <nav aria-label="On this page" className="hidden rounded-3xl border border-slate-200 p-6 lg:block">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-ink">On this page</p>
                <ul className="mt-4 space-y-1 border-l border-slate-200">
                  {toc.map((i) => (
                    <li key={i.id}>
                      <a
                        href={`#${i.id}`}
                        aria-current={active === i.id ? "location" : undefined}
                        className={cn(
                          "-ml-px block border-l-2 py-1.5 text-sm transition-colors",
                          i.level === 3 ? "pl-7" : "pl-4",
                          active === i.id
                            ? "border-brand font-semibold text-navy-900"
                            : "border-transparent text-slate-500 hover:text-navy-900"
                        )}
                      >
                        {i.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            <div className="rounded-3xl bg-navy-800 p-6 text-white">
              <h2 className="font-display text-xl font-semibold">Stay in the loop</h2>
              <p className="mt-1 text-sm text-slate-300">New articles and insights, straight to your inbox.</p>
              <form onSubmit={form.handleSubmit(subscribe)} noValidate className="mt-5 flex flex-col gap-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  aria-invalid={!!emailError}
                  aria-describedby={emailError ? "newsletter-email-error" : undefined}
                  className={cn(inputClass, "border-white/15 bg-white/10 text-white placeholder:text-slate-400 hover:border-white/30")}
                  {...form.register("email", {
                    required: "Enter your email address",
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" },
                  })}
                />
                {emailError && (
                  <p id="newsletter-email-error" role="alert" className="text-sm font-medium text-red-300">
                    {emailError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={pending}
                  className="min-h-12 rounded-full bg-brand font-semibold text-navy-950 transition-colors hover:bg-brand-hover disabled:opacity-60"
                >
                  {pending ? "Subscribing…" : "Subscribe"}
                </button>
              </form>
            </div>

            {relatedBlogs.length > 0 && (
              <div className="rounded-3xl border border-slate-200 p-6">
                <h2 className="font-display text-lg font-semibold text-navy-900">Related articles</h2>
                <ul className="mt-4 flex flex-col gap-5">
                  {relatedBlogs.map((r) => (
                    <li key={r.slug}>
                      <Link href={`/blogs/${r.slug}`} className="group flex gap-4">
                        <span className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                          {r.featuredImage && (
                            <Image src={r.featuredImage} alt="" fill sizes="64px" className="object-cover" />
                          )}
                        </span>
                        <span>
                          <span className="line-clamp-2 text-sm font-semibold text-navy-900 group-hover:underline group-hover:decoration-brand group-hover:underline-offset-4">
                            {r.title}
                          </span>
                          {r.publishedAt && (
                            <time dateTime={r.publishedAt} className="mt-1 block text-xs text-slate-500">
                              {formatDate(r.publishedAt)}
                            </time>
                          )}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </main>
  );
}
