"use client";

import { useMemo, useState } from "react";
import {
  ArrowsClockwiseIcon,
  CheckCircleIcon,
  ClockIcon,
  FileTextIcon,
  MagnifyingGlassIcon,
  XCircleIcon,
} from "@phosphor-icons/react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shell/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { useIsAdmin, useSyncTemplates, useTemplates } from "@/lib/client/queries";
import { relative } from "@/lib/format";
import { component, prettyName, templateVariables, unsupportedReason } from "@/lib/templates";
import type { Template } from "@/lib/types";
import { cn } from "@/lib/utils";
import { TemplatePreview } from "./template-preview";

type StatusFilter = "all" | "approved" | "pending" | "rejected";

const STATUS_FILTERS: Array<{ value: StatusFilter; label: string }> = [
  { value: "all", label: "All" },
  { value: "approved", label: "Approved" },
  { value: "pending", label: "Pending" },
  { value: "rejected", label: "Rejected" },
];

function statusGroup(status: string | null): Exclude<StatusFilter, "all"> | "other" {
  const s = status?.toUpperCase();
  if (s === "APPROVED") return "approved";
  if (s === "PENDING" || s === "IN_APPEAL") return "pending";
  if (s === "REJECTED" || s === "DISABLED" || s === "PAUSED") return "rejected";
  return "other";
}

export function StatusBadge({ status }: { status: string | null }) {
  const group = statusGroup(status);
  const label = (status ?? "unknown").toLowerCase().replace("_", " ");
  // Status always pairs an icon with its label, never color alone.
  if (group === "approved") {
    return (
      <Badge className="gap-1 bg-signal-400/15 text-brand-ink capitalize">
        <CheckCircleIcon weight="fill" /> {label}
      </Badge>
    );
  }
  if (group === "pending") {
    return (
      <Badge className="gap-1 bg-amber-500/15 text-amber-700 capitalize dark:text-amber-300">
        <ClockIcon weight="fill" /> {label}
      </Badge>
    );
  }
  if (group === "rejected") {
    return (
      <Badge variant="destructive" className="gap-1 capitalize">
        <XCircleIcon weight="fill" /> {label}
      </Badge>
    );
  }
  return (
    <Badge variant="outline" className="capitalize">
      {label}
    </Badge>
  );
}

export function Templates() {
  const { data: templates, isLoading, error } = useTemplates();
  const sync = useSyncTemplates();
  const isAdmin = useIsAdmin();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [open, setOpen] = useState<Template | null>(null);

  const lastSynced = useMemo(() => {
    const times = (templates ?? []).map((t) => t.lastSyncedAt).filter(Boolean) as string[];
    return times.sort().at(-1) ?? null;
  }, [templates]);

  const visible = useMemo(
    () =>
      (templates ?? [])
        .filter((t) => filter === "all" || statusGroup(t.status) === filter)
        .filter((t) =>
          `${t.name} ${t.language} ${t.category ?? ""} ${component(t, "BODY")?.text ?? ""}`
            .toLowerCase()
            .includes(search.toLowerCase()),
        )
        .sort((a, b) => a.name.localeCompare(b.name)),
    [templates, filter, search],
  );

  const runSync = () =>
    sync.mutate(undefined, {
      onSuccess: (synced) => toast.success(`Synced ${synced.length} templates from Meta`),
      onError: (e) => toast.error(`Sync failed: ${e.message}`),
    });

  return (
    <>
      <PageHeader
        title="Templates"
        description={
          lastSynced ? `Approved by Meta · last synced ${relative(lastSynced)}` : "Message templates approved by Meta"
        }
        actions={
          isAdmin && (
            <Button variant="outline" onClick={runSync} disabled={sync.isPending}>
              <ArrowsClockwiseIcon className={cn(sync.isPending && "animate-spin")} />
              <span className="hidden sm:inline">{sync.isPending ? "Syncing…" : "Sync from Meta"}</span>
            </Button>
          )
        }
      />

      <div className="mx-auto w-full max-w-7xl space-y-5 p-4 md:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div role="tablist" aria-label="Filter by status" className="flex gap-1">
            {STATUS_FILTERS.map((item) => (
              <button
                key={item.value}
                type="button"
                role="tab"
                aria-selected={filter === item.value}
                onClick={() => setFilter(item.value)}
                className={cn(
                  "h-8 px-3 font-mono text-[11px] tracking-wide uppercase transition-colors",
                  filter === item.value
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="relative sm:w-72">
            <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search templates"
              aria-label="Search templates"
              className="h-9 pl-9 text-sm"
            />
          </div>
        </div>

        {error ? (
          <Card className="p-6 text-sm text-destructive">{error.message}</Card>
        ) : isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => (
              <Skeleton key={i} className="h-44" />
            ))}
          </div>
        ) : visible.length === 0 ? (
          <Card className="items-center gap-3 py-16 text-center">
            <FileTextIcon weight="duotone" className="size-10 text-muted-foreground" />
            <p className="font-heading text-sm font-semibold">
              {templates?.length ? "No templates match" : "No templates yet"}
            </p>
            <p className="max-w-sm text-sm text-muted-foreground">
              {templates?.length
                ? "Try another filter or search."
                : isAdmin
                  ? "Create templates in Meta Business Manager, then sync them here."
                  : "Ask an admin to sync templates from Meta."}
            </p>
            {!templates?.length && isAdmin && (
              <Button onClick={runSync} disabled={sync.isPending}>
                <ArrowsClockwiseIcon className={cn(sync.isPending && "animate-spin")} /> Sync from Meta
              </Button>
            )}
          </Card>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((template) => {
              const vars = templateVariables(template);
              const varCount = vars.header.length + vars.body.length;
              return (
                <li key={template.id}>
                  <button
                    type="button"
                    onClick={() => setOpen(template)}
                    className="group flex h-full w-full flex-col gap-3 border bg-card p-4 text-left transition-all hover:-translate-y-0.5 hover:border-signal-400/70 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">{prettyName(template.name)}</p>
                        <p className="truncate font-mono text-[11px] text-muted-foreground">{template.name}</p>
                      </div>
                      <StatusBadge status={template.status} />
                    </div>
                    <p className="line-clamp-3 flex-1 text-sm text-muted-foreground">
                      {component(template, "BODY")?.text ?? "No body text"}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-muted-foreground uppercase">
                      <span className="bg-muted px-1.5 py-0.5">{template.language}</span>
                      {template.category && <span className="bg-muted px-1.5 py-0.5">{template.category}</span>}
                      {varCount > 0 && (
                        <span className="bg-muted px-1.5 py-0.5">
                          {varCount} variable{varCount === 1 ? "" : "s"}
                        </span>
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <Sheet open={!!open} onOpenChange={(next) => !next && setOpen(null)}>
        <SheetContent className="w-full gap-0 sm:max-w-md">
          {open && (
            <>
              <SheetHeader className="border-b">
                <SheetTitle className="font-heading">{prettyName(open.name)}</SheetTitle>
                <SheetDescription className="font-mono text-xs">{open.name}</SheetDescription>
              </SheetHeader>
              <div className="flex-1 overflow-y-auto">
                <TemplatePreview template={open} />
                <Separator />
                <dl className="grid grid-cols-2 gap-4 p-4 text-sm">
                  <div>
                    <dt className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">Status</dt>
                    <dd className="mt-1">
                      <StatusBadge status={open.status} />
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">Category</dt>
                    <dd className="mt-1 capitalize">{open.category?.toLowerCase() ?? "—"}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">Language</dt>
                    <dd className="mt-1 font-mono">{open.language}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">Last synced</dt>
                    <dd className="mt-1">{relative(open.lastSyncedAt)}</dd>
                  </div>
                </dl>
                {unsupportedReason(open) && (
                  <p className="mx-4 mb-4 bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-200">
                    This template can&apos;t be sent from the inbox yet: {unsupportedReason(open)}.
                  </p>
                )}
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
