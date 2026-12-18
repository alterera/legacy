import type { Icon } from "@phosphor-icons/react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function StatTile({
  label,
  value,
  detail,
  icon: IconComponent,
  accent = false,
}: {
  label: string;
  value: string;
  detail?: React.ReactNode;
  icon: Icon;
  /** Highlights the tile that needs attention (e.g. unread chats). */
  accent?: boolean;
}) {
  return (
    <Card
      className={cn(
        "relative gap-0 overflow-hidden p-5",
        accent && "border-signal-400/60 ring-1 ring-signal-400/30",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
          {label}
        </p>
        <span
          className={cn(
            "grid size-8 place-items-center",
            accent ? "bg-signal-400 text-navy-800" : "bg-muted text-foreground/70",
          )}
        >
          <IconComponent weight="duotone" className="size-4" />
        </span>
      </div>
      <p className="mt-3 font-mono text-3xl font-semibold tabular-nums tracking-tight">{value}</p>
      {detail && <div className="mt-1.5 text-xs text-muted-foreground">{detail}</div>}
    </Card>
  );
}

export function StatTileSkeleton() {
  return (
    <Card className="gap-0 p-5">
      <Skeleton className="h-3 w-24" />
      <Skeleton className="mt-5 h-8 w-20" />
      <Skeleton className="mt-3 h-3 w-32" />
    </Card>
  );
}
