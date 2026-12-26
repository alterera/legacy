"use client";

import Link from "next/link";
import { ArrowUpRight, Wand2 } from "lucide-react";
import { services } from "@/lib/site";
import { serviceIcons } from "@/lib/icons";
import { IconTile } from "@/components/site/IconTile";
import { Chip } from "../Chip";

export function ServicesBlock({ onAsk }: { onAsk: (prompt: string) => void }) {
  return (
    <ul className="grid gap-2.5 sm:grid-cols-2">
      {services.map((s, i) => {
        const Icon = serviceIcons[s.href];
        return (
          <li
            key={s.href}
            className="card flex flex-col gap-3 p-4 motion-safe:animate-fade-up sm:p-5 sm:[&:last-child:nth-child(odd)]:col-span-2"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="flex items-start gap-3">
              {Icon && <IconTile icon={Icon} size="sm" />}
              <div className="min-w-0">
                <h3 className="text-[15px] font-semibold text-fg">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-fg-muted">{s.short}</p>
              </div>
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-2 sm:pl-12">
              <Chip onClick={() => onAsk(`Tell me about ${s.title}`)} className="min-h-9 px-3.5 text-[13px]">
                <Wand2 aria-hidden="true" />
                Plan this
              </Chip>
              <Link
                href={s.href}
                className="inline-flex h-9 items-center gap-1 rounded-full px-2 text-[13px] font-medium text-fg-muted hover:text-fg"
              >
                Learn more
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
