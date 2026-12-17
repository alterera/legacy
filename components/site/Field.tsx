import { cn } from "@/lib/utils";

/** Shared look for text inputs and textareas. */
export const fieldClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-navy-900 shadow-none transition-colors placeholder:text-slate-400 hover:border-slate-400 focus-visible:border-brand-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/20 aria-[invalid=true]:border-red-500 disabled:cursor-not-allowed disabled:opacity-60 md:text-[15px]";

export const inputClass = cn(fieldClass, "h-12");
export const textareaClass = cn(fieldClass, "min-h-32 py-3");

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
      <label htmlFor={id} className="text-sm font-medium text-navy-900">
        {label}
        {optional && <span className="font-normal text-slate-500"> (optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-sm text-slate-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

/** Primary submit button for forms on light backgrounds. */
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
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className={cn(
        "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand px-6 text-base font-semibold text-navy-950 shadow-[0_8px_24px_-8px_rgb(68_217_117/0.55)] transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60",
        className
      )}
    >
      {pending ? pendingLabel : children}
    </button>
  );
}
