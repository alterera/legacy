"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { SplitText, gsap, prefersReducedMotion, useGSAP } from "./gsap";

interface SplitHeadingProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  /** "load" plays at once (page headers); "scroll" waits until it scrolls into view. */
  trigger?: "load" | "scroll";
  delay?: number;
}

/**
 * Headline that rises in word by word from behind a mask (GSAP SplitText).
 * Hidden by CSS only while JS is running (html.js [data-split]); a CSS
 * fallback shows it after 1.5s if the script never arrives. Screen readers
 * get the plain text via aria-label, and the split is reverted afterwards.
 */
export function SplitHeading({ children, as: Tag = "h2", className, trigger = "scroll", delay = 0 }: SplitHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const ready = () => el.setAttribute("data-split-ready", "");
      if (prefersReducedMotion()) {
        ready();
        return;
      }

      const split = SplitText.create(el, { type: "words,lines", mask: "lines", linesClass: "split-line", aria: "auto" });
      ready();
      gsap.from(split.words, {
        yPercent: 110,
        duration: 1.1,
        delay,
        stagger: 0.045,
        ease: "expo.out",
        scrollTrigger: trigger === "scroll" ? { trigger: el, start: "top 90%", once: true } : undefined,
        onComplete: () => split.revert(),
      });
      return () => split.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} data-split="" className={cn(className)}>
      {children}
    </Tag>
  );
}
