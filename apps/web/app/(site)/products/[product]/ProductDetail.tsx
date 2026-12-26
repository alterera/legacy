"use client";

import Image from "next/image";
import { ArrowUpRight, PlayCircle, ShoppingCart } from "lucide-react";
import type { PortableTextBlock } from "@portabletext/react";
import Statics from "@/components/Statics";
import Collab from "@/components/Collab";
import { PageHero, HeroPanel, PanelLabel } from "@/components/site/PageHero";
import { ctaClass } from "@/components/site/CtaLink";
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
      className={ctaClass("primary", "lg", className)}
    >
      <ShoppingCart aria-hidden="true" className="size-4" />
      Buy now
    </button>
  );

  const previewLink = (className = "") =>
    p.liveUrl && (
      <a
        href={p.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={ctaClass("outline", "lg", className)}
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
            {previewLink()}
          </>
        }
        aside={
          <HeroPanel>
            {typeof p.price === "number" && (
              <div>
                <PanelLabel>Price</PanelLabel>
                <p className="mt-1 text-4xl font-semibold tracking-tight tabular-nums text-fg">{inr(p.price)}</p>
              </div>
            )}
            {!!p.techs?.length && (
              <div className="mt-6">
                <PanelLabel>Built with</PanelLabel>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {p.techs.map((t) => (
                    <li key={t.name} className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-fg-muted">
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
                  preload
                  sizes="(max-width: 1024px) 100vw, 760px"
                  className="h-auto w-full"
                />
              </div>
            )}
            <RichText value={p.overview} className="mt-10 max-w-3xl" />
          </article>

          <aside className="flex flex-col gap-5 lg:sticky lg:top-24 lg:self-start">
            {!!p.details?.length && (
              <div className="card p-6">
                <h2 className="text-xl font-semibold tracking-tight text-fg">Product info</h2>
                <dl className="mt-4 divide-y divide-border text-sm">
                  {p.details.map((d) => (
                    <div key={d.name} className="flex justify-between gap-6 py-3">
                      <dt className="text-fg-subtle">{d.name}</dt>
                      <dd className="text-right font-medium text-fg">{d.info}</dd>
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
                className="group flex min-h-14 items-center justify-between rounded-2xl border border-border bg-surface px-5 font-medium text-fg transition-colors hover:bg-surface-hover"
              >
                <span className="inline-flex items-center gap-3">
                  <PlayCircle aria-hidden="true" className="size-5 text-fg-subtle" />
                  Watch the demo video
                </span>
                <ArrowUpRight aria-hidden="true" className="size-5 text-fg-subtle" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}

            <div className="card p-6">
              <h2 className="text-xl font-semibold tracking-tight text-fg">Need it customised?</h2>
              <p className="mt-1 text-sm text-fg-muted">Tell us what you&apos;d change and we&apos;ll send a quote.</p>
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
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg/90 px-4 pb-[max(env(safe-area-inset-bottom),12px)] pt-3 backdrop-blur-xl md:hidden">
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
