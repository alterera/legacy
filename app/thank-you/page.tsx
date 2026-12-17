"use client";

import { useEffect } from "react";
import { Check } from "lucide-react";
import { CtaLink } from "@/components/site/CtaLink";
import { Icon3D, type Icon3DName } from "@/components/site/Icon3D";

const nextSteps: { icon: Icon3DName; title: string; text: string }[] = [
  { icon: "envelope", title: "We get in touch", text: "Our team will contact you within 24 hours to schedule the installation." },
  { icon: "graduation-cap", title: "Training", text: "We'll walk your team through the product so everyone can use it with confidence." },
  { icon: "gear", title: "Ongoing support", text: "You'll receive ongoing support and updates after go-live." },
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
      <section className="relative isolate overflow-hidden bg-navy-800 text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div aria-hidden="true" className="absolute -top-40 left-1/2 -z-10 h-[420px] w-[800px] -translate-x-1/2 rounded-full bg-brand/25 blur-[120px]" />
        <div className="container-page flex flex-col items-center pb-16 pt-32 text-center md:pb-20 md:pt-40">
          <span className="grid size-20 place-items-center rounded-full bg-brand text-navy-950 shadow-[0_0_0_10px_rgb(68_217_117/0.15),0_20px_40px_-12px_rgb(68_217_117/0.6)]">
            <Check aria-hidden="true" className="size-10" strokeWidth={3} />
          </span>
          <h1 className="mt-8 max-w-2xl text-balance font-display text-4xl font-semibold leading-[1.05] md:text-6xl">
            Thank you for your purchase!
          </h1>
          <p className="mt-5 max-w-xl text-base text-slate-300 md:text-lg">
            Your order has been placed. Our team will get in touch shortly to set up installation and training.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="container-page">
          <h2 className="text-center font-display text-2xl font-semibold text-navy-900 md:text-3xl">What happens next</h2>
          <ol className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">
            {nextSteps.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-4 rounded-3xl border border-slate-200 p-6">
                <div className="flex items-center justify-between">
                  <Icon3D name={s.icon} size="md" interactive={false} />
                  <span className="font-display text-3xl font-semibold text-slate-200">0{i + 1}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-navy-900">{s.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <CtaLink href="/contact" variant="navy">Contact support</CtaLink>
            <CtaLink href="/case-studies" variant="ghost-light" arrow={false}>
              Read our case studies
            </CtaLink>
          </div>
        </div>
      </section>
    </main>
  );
}
