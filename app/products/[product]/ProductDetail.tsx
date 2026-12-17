"use client";

import Image from "next/image";
import { ArrowUpRight, PlayCircle, ShoppingCart } from "lucide-react";
import type { PortableTextBlock } from "@portabletext/react";
import Statics from "@/components/Statics";
import Collab from "@/components/Collab";
import { PageHero, HeroPanel } from "@/components/site/PageHero";
import { RichText } from "@/components/site/RichText";
import { InquiryForm } from "@/components/site/InquiryForm";

type ProductData = {
  category: string;
  name: string;
  price: number;
  description: string;
  payLink: string;
  industry: string;
  techs: { name: string; image: string }[];
  image: string;
  overview: PortableTextBlock[];
  liveUrl: string;
  videoUrl: string;
  details: { name: string; info: string }[];
  slug: { current: string };
};

interface ProductDetailProps {
  productData: ProductData;
}

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export default function ProductDetail({ productData: p }: ProductDetailProps) {
  const handlePurchase = async () => {
    if (!p) {
      console.error("Product data is not available");
      return;
    }
    const contentId = typeof p.slug === "object" ? p.slug.current : p.slug;
    try {
      if (typeof window.fbq === "function") {
        window.fbq("track", "Purchase", {
          value: p.price,
          currency: "INR",
          content_name: p.name,
          content_type: "product",
          content_ids: [contentId],
        });
      }

      // Server-side event via the Conversion API.
      await fetch("/api/conversion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventName: "Purchase",
          eventData: {
            value: p.price,
            currency: "INR",
            content_name: p.name,
            content_type: "product",
            content_ids: [contentId],
          },
        }),
      });

      // Read by the thank-you page.
      localStorage.setItem(
        "purchaseData",
        JSON.stringify({ productName: p.name, price: p.price, date: new Date().toISOString() })
      );
      window.location.href = p.payLink;
    } catch (error) {
      console.error("Purchase tracking error:", error);
      // Tracking must never block the payment.
      window.location.href = p.payLink;
    }
  };

  const buyButton = (className = "") => (
    <button
      type="button"
      onClick={handlePurchase}
      disabled={!p.payLink}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 font-semibold text-navy-950 shadow-[0_8px_24px_-8px_rgb(68_217_117/0.55)] transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      <ShoppingCart aria-hidden="true" className="size-4" />
      Buy now
    </button>
  );

  const previewLink = (className = "", dark = false) =>
    p.liveUrl && (
      <a
        href={p.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-6 font-semibold transition-colors ${
          dark
            ? "border-white/20 text-white hover:border-white/40 hover:bg-white/10"
            : "border-slate-300 text-navy-800 hover:border-slate-400 hover:bg-slate-50"
        } ${className}`}
      >
        Live preview
        <ArrowUpRight aria-hidden="true" className="size-4" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );

  return (
    <main id="main" className="pb-20 md:pb-0">
      <PageHero
        eyebrow={p.category || "Product"}
        title={p.name}
        description={p.description}
        back={{ href: "/products", label: "All products" }}
        actions={
          <>
            {buyButton()}
            {previewLink("", true)}
          </>
        }
        aside={
          <HeroPanel>
            {typeof p.price === "number" && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-soft">Price</p>
                <p className="mt-1 font-display text-4xl font-semibold">{inr(p.price)}</p>
              </div>
            )}
            {!!p.techs?.length && (
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-soft">Built with</p>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {p.techs.map((t) => (
                    <li key={t.name} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium">
                      {t.image && <Image src={t.image} alt="" width={16} height={16} className="size-4 object-contain" />}
                      {t.name}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </HeroPanel>
        }
      />

      <section className="bg-white py-14 md:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14">
          <article className="min-w-0">
            {p.image && (
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
                <Image
                  src={p.image}
                  alt={`${p.name} screenshot`}
                  width={1600}
                  height={1000}
                  priority
                  sizes="(max-width: 1024px) 100vw, 760px"
                  className="h-auto w-full"
                />
              </div>
            )}
            <RichText value={p.overview} className="mt-10 max-w-3xl" />
          </article>

          <aside className="flex flex-col gap-5 lg:sticky lg:top-24 lg:self-start">
            {!!p.details?.length && (
              <div className="rounded-3xl border border-slate-200 p-6">
                <h2 className="font-display text-xl font-semibold text-navy-900">Product info</h2>
                <dl className="mt-4 divide-y divide-slate-200 text-sm">
                  {p.details.map((d) => (
                    <div key={d.name} className="flex justify-between gap-6 py-3">
                      <dt className="text-slate-500">{d.name}</dt>
                      <dd className="text-right font-medium text-navy-900">{d.info}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {p.videoUrl && (
              <a
                href={p.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-14 items-center justify-between rounded-2xl border border-slate-200 px-5 font-semibold text-navy-900 transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                <span className="inline-flex items-center gap-3">
                  <PlayCircle aria-hidden="true" className="size-5 text-brand-ink" />
                  Watch the demo video
                </span>
                <ArrowUpRight aria-hidden="true" className="size-5 text-slate-400" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="font-display text-xl font-semibold text-navy-900">Need it customised?</h2>
              <p className="mt-1 text-sm text-slate-600">Tell us what you&apos;d change and we&apos;ll send a quote.</p>
              <div className="mt-5">
                <InquiryForm
                  formType="Customize Request"
                  projectName={p.name}
                  projectCategory={p.category}
                  submitLabel="Send request"
                  messagePlaceholder="Features to add, integrations, branding…"
                />
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Mobile purchase bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur md:hidden">
        <div className="flex gap-3">
          {previewLink("flex-1")}
          {buyButton("flex-1")}
        </div>
      </div>

      <Statics />
      <Collab />
    </main>
  );
}
