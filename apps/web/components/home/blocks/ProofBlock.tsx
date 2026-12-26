"use client";

import Image from "next/image";
import { Quote } from "lucide-react";
import { mediaUrl } from "@/lib/media";
import { stats, testimonials } from "@/lib/site";

export function ProofBlock() {
  return (
    <div className="space-y-3">
      <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="card flex flex-col gap-1 p-4 motion-safe:animate-fade-up"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <dt className="order-2 text-[13px] leading-snug text-fg-muted">{s.label}</dt>
            <dd className="order-1 text-3xl font-semibold tracking-tight tabular-nums text-fg">
              {s.value}
              <span className="text-brand">{s.suffix}</span>
            </dd>
          </div>
        ))}
      </dl>

      <ul className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
        {testimonials.map((t, i) => (
          <li
            key={t.name}
            className="w-[82%] shrink-0 snap-start motion-safe:animate-fade-up sm:w-auto"
            style={{ animationDelay: `${240 + i * 80}ms` }}
          >
            <figure className="card flex h-full flex-col justify-between gap-4 p-4">
              <div>
                <Quote aria-hidden="true" className="size-4 text-brand" />
                <blockquote className="mt-2 text-sm leading-relaxed text-fg">{t.quote}</blockquote>
              </div>
              <figcaption className="flex items-center gap-3">
                <Image
                  src={mediaUrl(t.image)}
                  alt=""
                  width={36}
                  height={36}
                  className="size-9 rounded-full object-cover grayscale"
                />
                <span className="min-w-0">
                  <span className="block truncate text-[13px] font-medium text-fg">{t.name}</span>
                  <span className="block truncate text-xs text-fg-subtle">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
