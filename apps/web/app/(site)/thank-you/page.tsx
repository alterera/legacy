"use client";

import { useEffect } from "react";
import { Check, GraduationCap, LifeBuoy, PhoneCall, type LucideIcon } from "lucide-react";
import { CtaLink } from "@/components/site/CtaLink";
import { IconTile } from "@/components/site/IconTile";

const nextSteps: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: PhoneCall, title: "We get in touch", text: "Our team will contact you within 24 hours to schedule the installation." },
  { icon: GraduationCap, title: "Training", text: "We'll walk your team through the product so everyone can use it with confidence." },
  { icon: LifeBuoy, title: "Ongoing support", text: "You'll receive ongoing support and updates after go-live." },
];

export default function ThankYouPage() {
  // Report the purchase to Meta Pixel once, using data stored before checkout.
  useEffect(() => {
    const purchaseData = localStorage.getItem("purchaseData");
    if (purchaseData && typeof window.fbq !== "undefined") {
      const { productName, price } = JSON.parse(purchaseData);
      window.fbq("track", "Purchase", {
        value: price,
        currency: "INR",
        content_name: productName,
        content_type: "product",
      });
      localStorage.removeItem("purchaseData");
    }
  }, []);

  return (
    <main id="main">
      <section className="relative isolate overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="bg-dots absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_30%,black,transparent)]"
        />
        <div className="container-page flex flex-col items-center pb-16 pt-36 text-center md:pb-24 md:pt-44">
          <span className="rise grid size-16 place-items-center rounded-full bg-brand text-brand-fg shadow-[0_0_0_10px_var(--brand-tint)]">
            <Check aria-hidden="true" className="size-8" strokeWidth={2.5} />
          </span>
          <h1
            className="rise mt-8 max-w-2xl text-balance text-4xl font-semibold leading-[1.02] tracking-tight text-fg md:text-6xl"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            Thank you for your purchase!
          </h1>
          <p className="rise mt-5 max-w-xl text-base text-fg-muted md:text-lg" style={{ "--i": 2 } as React.CSSProperties}>
            Your order has been placed. Our team will get in touch shortly to set up installation and training.
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <h2 className="text-center text-2xl font-semibold tracking-tight text-fg md:text-3xl">What happens next</h2>
          <ol className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3">
            {nextSteps.map((s, i) => (
              <li key={s.title} className="card flex flex-col gap-4 p-6">
                <div className="flex items-center justify-between">
                  <IconTile icon={s.icon} size="sm" />
                  <span className="font-mono text-sm text-fg-subtle">0{i + 1}</span>
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-fg">{s.title}</h3>
                <p className="text-sm leading-relaxed text-fg-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <CtaLink href="/contact" variant="solid">
              Contact support
            </CtaLink>
            <CtaLink href="/case-studies" variant="outline">
              Read our case studies
            </CtaLink>
          </div>
        </div>
      </section>
    </main>
  );
}
