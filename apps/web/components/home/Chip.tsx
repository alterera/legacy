import { cn } from "@/lib/utils";

/** Suggested prompt. Quiet outline pill; never wraps. */
export function Chip({ className, children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-full border border-border bg-bg px-4 text-sm text-fg-muted",
        "transition-[background-color,border-color,color,transform] duration-200 hover:border-border-strong hover:bg-muted hover:text-fg",
        "active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
