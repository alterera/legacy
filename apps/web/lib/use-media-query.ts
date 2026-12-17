"use client";

import { useSyncExternalStore } from "react";

/** Live result of a CSS media query; false during server render. */
export function useMediaQuery(query: string, enabled = true): boolean {
  return useSyncExternalStore(
    (onChange) => {
      if (!enabled) return () => {};
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => enabled && window.matchMedia(query).matches,
    () => false
  );
}
