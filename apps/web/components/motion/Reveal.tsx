"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { gsap, inViewAtLoad, prefersReducedMotion, useGSAP } from "./gsap";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Animate direct children one after another instead of the block as a whole. */
  stagger?: boolean;
  as?: "div" | "section" | "ul" | "ol";
  /** Distance in px to rise from. */
  y?: number;
  delay?: number;
}

/**
 * Fades content up as it scrolls into view (GSAP ScrollTrigger).
 * Content is visible in the server HTML: nothing is hidden for crawlers,
 * no-JS visitors or reduced motion, and items already on screen at load
 * are left alone so they never blink.
 */
export function Reveal({ children, className, stagger = false, as: Tag = "div", y = 28, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || prefersReducedMotion() || inViewAtLoad(root)) return;
      const targets = stagger ? Array.from(root.children) : [root];
      gsap.from(targets, {
        autoAlpha: 0,
        y,
        duration: 1,
        delay,
        stagger: stagger ? 0.08 : 0,
        ease: "expo.out",
        clearProps: "transform,opacity,visibility",
        scrollTrigger: { trigger: root, start: "top 88%", once: true },
      });
    },
    { scope: ref },
  );

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={cn(className)}>
      {children}
    </Tag>
  );
}
