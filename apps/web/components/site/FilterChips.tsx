"use client";

import { cn } from "@/lib/utils";

/** Single-choice filter as toggle buttons. The selected one is solid; the rest are quiet. */
export function FilterChips({
  options,
  value,
  onChange,
  label,
  className,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
  label: string;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onChange(o)}
          aria-pressed={value === o}
          className={cn(
            "min-h-10 rounded-full border px-4 text-sm font-medium transition-colors duration-200",
            value === o
              ? "border-fg bg-fg text-bg"
              : "border-border text-fg-muted hover:border-border-strong hover:text-fg",
          )}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
