"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";

const steps = [
  {
    title: "Discover",
    text: "A free call to understand your goals, users and budget. You get a written scope, timeline and estimate.",
    meta: "Week 0",
  },
  {
    title: "Design",
    text: "Clickable designs you can try before a line of code is written. Changes here are cheap, so we make them here.",
    meta: "Weeks 1–2",
  },
  {
    title: "Build",
    text: "Short sprints with a working demo every week. You see progress, not status reports.",
    meta: "Weeks 2–10",
  },
  {
    title: "Launch & run",
    text: "We ship, monitor and keep improving: hosting, updates, support and new features when you need them.",
    meta: "Ongoing",
  },
];

/** Steps on a rail that fills in red as you scroll (GSAP ScrollTrigger scrub). */
export function ProcessSteps() {
  const ref = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-rail]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 70%", end: "bottom 60%", scrub: 0.5 },
        },
      );
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0.25 },
          {
            opacity: 1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 75%", end: "top 50%", scrub: true },
          },
        );
        const dot = el.querySelector("[data-dot]");
        if (dot)
          gsap.fromTo(
            dot,
            { backgroundColor: "var(--bg)", borderColor: "var(--border-strong)" },
            {
              backgroundColor: "var(--brand)",
              borderColor: "var(--brand)",
              scrollTrigger: { trigger: el, start: "top 62%", toggleActions: "play none none reverse" },
              duration: 0.3,
            },
          );
      });
    },
    { scope: ref },
  );

  return (
    <ol ref={ref} className="relative">
      <span aria-hidden="true" className="absolute bottom-3 left-[7px] top-3 w-px bg-border" />
      <span aria-hidden="true" data-rail className="absolute bottom-3 left-[7px] top-3 w-px origin-top bg-brand" />
      {steps.map((s, i) => (
        <li key={s.title} data-step className="relative pb-14 pl-12 last:pb-0">
          <span
            aria-hidden="true"
            data-dot
            className="absolute left-0 top-2 size-[15px] rounded-full border-2 border-border-strong bg-bg"
          />
          <p className="font-mono text-xs text-fg-subtle">
            {String(i + 1).padStart(2, "0")} · {s.meta}
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-fg md:text-3xl">{s.title}</h3>
          <p className="mt-3 max-w-lg leading-relaxed text-fg-muted md:text-lg">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
