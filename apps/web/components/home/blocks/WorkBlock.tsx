"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ImageOff } from "lucide-react";
import { useHomeData } from "../home-data";

export function WorkBlock({ source }: { source: "case-studies" | "products" }) {
  const data = useHomeData();
  const items = (source === "products" ? data.products : data.caseStudies).slice(0, 6);
  const allHref = source === "products" ? "/products" : "/case-studies";
  const allLabel = source === "products" ? "All products" : "All case studies";

  if (!items.length) {
    return (
      <Link
        href={allHref}
        className="card inline-flex items-center gap-2 px-4 py-3 text-sm text-fg hover:bg-surface-hover"
      >
        Browse {allLabel.toLowerCase()}
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    );
  }

  return (
    <div>
      {/* Swipe rail on phones, grid from small tablets up */}
      <ul className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0">
        {items.map((item, i) => (
          <li
            key={item.href}
            className="w-[78%] shrink-0 snap-start motion-safe:animate-fade-up sm:w-auto"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <Link
              href={item.href}
              className="card group flex h-full flex-col overflow-hidden transition-[transform,background-color] duration-300 ease-out-quart hover:-translate-y-0.5 hover:bg-surface-hover"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 340px, 78vw"
                    className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                  />
                ) : (
                  <ImageOff aria-hidden="true" className="absolute inset-0 m-auto size-6 text-fg-subtle" />
                )}
              </div>
              <div className="flex flex-1 items-start justify-between gap-3 p-4">
                <div className="min-w-0">
                  <h3 className="truncate text-[15px] font-semibold text-fg">{item.name}</h3>
                  {(item.category || item.industry) && (
                    <p className="mt-0.5 truncate text-[13px] text-fg-subtle">
                      {[item.category, item.industry].filter(Boolean).join(" · ")}
                    </p>
                  )}
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-fg-subtle transition-[transform,color] duration-300 group-hover:rotate-45 group-hover:text-fg"
                />
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={allHref}
        className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-full px-1 text-[13px] font-medium text-fg underline decoration-border-strong underline-offset-4 hover:decoration-brand"
      >
        {allLabel}
        <ArrowRight aria-hidden="true" className="size-3.5" />
      </Link>
    </div>
  );
}
