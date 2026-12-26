import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { ctaClass } from "./CtaLink";

/** Shared look for text inputs and textareas. 16px text so iOS doesn't zoom in. */
export const fieldClass = cn(
  "w-full rounded-xl border border-border bg-surface px-4 text-base text-fg shadow-none",
  "placeholder:text-fg-subtle transition-[border-color,box-shadow] duration-150",
  "hover:border-border-strong focus-visible:border-fg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-fg/10",
  "aria-[invalid=true]:border-brand disabled:cursor-not-allowed disabled:opacity-60",
);

export const inputClass = cn(fieldClass, "h-12");
export const textareaClass = cn(fieldClass, "min-h-32 py-3 leading-relaxed");

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
}

/** Label, control and error message, wired together for screen readers. */
export function Field({ id, label, error, hint, optional, className, children }: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm font-medium text-fg">
        {label}
        {optional && <span className="font-normal text-fg-subtle"> (optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-sm text-fg-subtle">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm font-medium text-brand-text">
          {error}
        </p>
      )}
    </div>
  );
}

/** Submit button for forms: the red main action. */
export function SubmitButton({
  children,
  pending,
  pendingLabel = "Sending…",
  className,
}: {
  children: React.ReactNode;
  pending?: boolean;
  pendingLabel?: string;
  className?: string;
}) {
  return (
    <button type="submit" disabled={pending} aria-busy={pending} className={ctaClass("primary", "lg", cn("w-full", className))}>
      {pending && <Loader2 aria-hidden="true" className="animate-spin" />}
      {pending ? pendingLabel : children}
    </button>
  );
}
