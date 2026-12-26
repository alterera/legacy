import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Line icon in a hairline tile. Turns red when a parent `group` is hovered. Decorative. */
export function IconTile({ icon: Icon, className, size = "md" }: { icon: LucideIcon; className?: string; size?: "sm" | "md" | "lg" }) {
  const s = { sm: "size-9 rounded-lg [&_svg]:size-4", md: "size-11 rounded-xl [&_svg]:size-5", lg: "size-14 rounded-2xl [&_svg]:size-6" }[size];
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center border border-border bg-bg text-fg transition-colors duration-300",
        "group-hover:border-brand/40 group-hover:text-brand-text",
        s,
        className,
      )}
    >
      <Icon strokeWidth={1.75} />
    </span>
  );
}
