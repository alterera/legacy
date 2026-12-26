"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface ComposerProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  busy: boolean;
  /** Example questions the placeholder cycles through while the box is empty. */
  placeholders?: string[];
  size?: "lg" | "md";
  autoFocus?: boolean;
  id?: string;
  className?: string;
}

const MAX_HEIGHT = 168; // about six lines, then the textarea scrolls

/** The message box. Enter sends, Shift+Enter adds a line. */
export const Composer = forwardRef<HTMLTextAreaElement, ComposerProps>(
  ({ value, onChange, onSubmit, busy, placeholders, size = "md", autoFocus, id = "composer", className }, ref) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    useImperativeHandle(ref, () => textareaRef.current as HTMLTextAreaElement);
    const [hint, setHint] = useState(0);
    const [focused, setFocused] = useState(false);

    // Grow with the content
    useEffect(() => {
      const el = textareaRef.current;
      if (!el) return;
      el.style.height = "auto";
      el.style.height = `${Math.min(el.scrollHeight, MAX_HEIGHT)}px`;
    }, [value]);

    // Focus on desktop only: on phones it would pop the keyboard up unasked
    useEffect(() => {
      if (autoFocus && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        textareaRef.current?.focus({ preventScroll: true });
      }
    }, [autoFocus]);

    // Rotate the example questions (paused while typing or for reduced motion)
    const cycling = !!placeholders?.length && !value && !focused;
    useEffect(() => {
      if (!cycling || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const t = window.setInterval(() => setHint((h) => h + 1), 3200);
      return () => window.clearInterval(t);
    }, [cycling]);

    const canSend = value.trim().length > 0 && !busy;
    const placeholder = placeholders?.length ? placeholders[hint % placeholders.length] : "Ask Alterera anything…";

    return (
      <form
        aria-label="Ask Alterera"
        onSubmit={(e) => {
          e.preventDefault();
          if (canSend) onSubmit();
        }}
        className={cn(
          "group/composer relative flex items-end gap-2 border border-border bg-surface text-left",
          "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_32px_-16px_rgb(0_0_0/0.18)] dark:shadow-[0_0_0_1px_rgb(255_255_255/0.02),0_16px_40px_-20px_rgb(0_0_0/0.8)]",
          "transition-[border-color,box-shadow] duration-200 focus-within:border-border-strong",
          "focus-within:shadow-[0_0_0_4px_var(--brand-tint),0_12px_32px_-16px_rgb(0_0_0/0.2)]",
          size === "lg" ? "rounded-[28px] p-2.5 pl-5" : "rounded-[26px] p-2 pl-4",
          className,
        )}
      >
        <label htmlFor={id} className="sr-only">
          Message Alterera
        </label>
        <textarea
          id={id}
          ref={textareaRef}
          rows={1}
          value={value}
          maxLength={2000}
          enterKeyHint="send"
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              if (canSend) onSubmit();
            }
          }}
          className={cn(
            // 16px minimum stops iOS from zooming into the field
            "max-h-[168px] min-h-11 flex-1 resize-none bg-transparent py-[11px] text-base leading-[22px] text-fg",
            "placeholder:text-fg-subtle placeholder:transition-opacity focus:outline-none focus-visible:outline-none",
            size === "lg" && "md:text-[17px]",
          )}
        />
        <button
          type="submit"
          aria-label={busy ? "Waiting for the answer" : "Send"}
          disabled={!canSend}
          className={cn(
            "grid size-11 shrink-0 place-items-center rounded-full transition-[background-color,color,transform] duration-200",
            canSend ? "bg-fg text-bg hover:opacity-90 active:scale-95" : "bg-muted text-fg-subtle",
          )}
        >
          <ArrowUp aria-hidden="true" className="size-5" strokeWidth={2.25} />
        </button>
      </form>
    );
  },
);
Composer.displayName = "Composer";
