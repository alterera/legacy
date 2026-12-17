"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface LazyVideoProps {
  src: string;
  poster: string;
  className?: string;
  /** Skip video on viewports below this breakpoint (e.g. "md" = mobile gets poster only) */
  mobileFallback?: boolean;
  rounded?: string;
}

export function LazyVideo({
  src,
  poster,
  className = "absolute inset-0 w-full h-full object-cover",
  mobileFallback = false,
  rounded,
}: LazyVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionQuery.matches);
    const onMotionChange = (e: MediaQueryListEvent) =>
      setReducedMotion(e.matches);
    motionQuery.addEventListener("change", onMotionChange);

    if (mobileFallback) {
      const mobileQuery = window.matchMedia("(max-width: 767px)");
      setIsMobile(mobileQuery.matches);
      const onMobileChange = (e: MediaQueryListEvent) =>
        setIsMobile(e.matches);
      mobileQuery.addEventListener("change", onMobileChange);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
      observer.disconnect();
    };
  }, [mobileFallback]);

  useEffect(() => {
    if (shouldLoad && videoRef.current && !reducedMotion && !isMobile) {
      videoRef.current.play().catch(() => {
        /* autoplay blocked */
      });
    }
  }, [shouldLoad, reducedMotion, isMobile]);

  const showPosterOnly = reducedMotion || (mobileFallback && isMobile);

  const roundedClass = rounded ?? "";

  return (
    <div ref={containerRef} className={`relative w-full h-full ${roundedClass}`}>
      {showPosterOnly || !shouldLoad ? (
        <Image
          src={poster}
          alt=""
          fill
          className={`${className} ${roundedClass}`}
          sizes="100vw"
          aria-hidden="true"
          unoptimized={poster.startsWith("http")}
        />
      ) : (
        <video
          ref={videoRef}
          className={`${className} ${roundedClass}`}
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          poster={poster}
        >
          {shouldLoad && <source src={src} type="video/mp4" />}
        </video>
      )}
    </div>
  );
}
