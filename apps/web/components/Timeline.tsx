"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";

interface Milestone {
  year: string;
  title: string;
  description: string;
}

const milestones: Milestone[] = [
  { year: "2020", title: "Our beginning", description: "Founded with a vision to transform digital solutions in North East India." },
  { year: "2021", title: "Growth & expansion", description: "Expanded our services and team to serve more clients across the region." },
  { year: "2022", title: "Innovation hub", description: "Launched our innovation hub to develop cutting-edge solutions." },
  { year: "2023", title: "Market leadership", description: "Established ourselves as a leading software enterprise in North East India." },
];

/** Milestones with a line that draws itself as you scroll (GSAP scrub). */
export default function Timeline() {
  const ref = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-line]",
        { scaleX: 0, scaleY: 0 },
        {
          scaleX: 1,
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom 60%", scrub: 0.6 },
        },
      );
      gsap.from("[data-milestone]", {
        autoAlpha: 0,
        y: 20,
        stagger: 0.12,
        duration: 0.9,
        clearProps: "all",
        scrollTrigger: { trigger: ref.current, start: "top 80%", once: true },
      });
    },
    { scope: ref },
  );

  return (
    <ol ref={ref} className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-8">
      <span aria-hidden="true" className="absolute bottom-0 left-[5px] top-0 w-px bg-border md:inset-x-0 md:bottom-auto md:top-[5px] md:h-px md:w-auto" />
      <span
        aria-hidden="true"
        data-line
        className="absolute bottom-0 left-[5px] top-0 w-px origin-top bg-brand md:inset-x-0 md:bottom-auto md:top-[5px] md:h-px md:w-auto md:origin-left"
      />
      {milestones.map((m) => (
        <li key={m.year} data-milestone className="relative pl-8 md:pl-0 md:pt-10">
          <span aria-hidden="true" className="absolute left-0 top-1.5 size-[11px] rounded-full border-2 border-brand bg-bg md:top-0" />
          <p className="font-mono text-sm text-fg-subtle">{m.year}</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-fg">{m.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-fg-muted">{m.description}</p>
        </li>
      ))}
    </ol>
  );
}
