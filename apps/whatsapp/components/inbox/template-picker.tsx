"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeftIcon, CircleNotchIcon, MagnifyingGlassIcon, PaperPlaneRightIcon } from "@phosphor-icons/react";
import { TemplatePreview } from "@/components/templates/template-preview";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { useTemplates } from "@/lib/client/queries";
import {
  buildTemplateMessage,
  component,
  isApproved,
  prettyName,
  templateVariables,
  unsupportedReason,
} from "@/lib/templates";
import type { SendMessageInput, Template } from "@/lib/types";
import { cn } from "@/lib/utils";

export function TemplatePicker({
  open,
  onOpenChange,
  onSend,
  sending,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSend: (input: SendMessageInput) => void;
  sending: boolean;
}) {
  const { data: templates, isLoading } = useTemplates();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Template | null>(null);
  const [values, setValues] = useState<Record<string, string>>({});

  const approved = useMemo(
    () =>
      (templates ?? [])
        .filter(isApproved)
        .filter((t) => `${t.name} ${t.language}`.toLowerCase().includes(search.toLowerCase())),
    [templates, search],
  );

  const vars = selected ? templateVariables(selected) : { header: [], body: [] };
  const fields = [
    ...vars.header.map((key) => ({ id: `header:${key}`, label: `Header {{${key}}}` })),
    ...vars.body.map((key) => ({ id: `body:${key}`, label: `Body {{${key}}}` })),
  ];
  const missing = fields.some((field) => !values[field.id]?.trim());

  function close(next: boolean) {
    onOpenChange(next);
    if (!next) {
      setSelected(null);
      setValues({});
      setSearch("");
    }
  }

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="gap-0 p-0 sm:max-w-2xl">
        <DialogHeader className="border-b p-4">
          <DialogTitle className="font-heading">
            {selected ? prettyName(selected.name) : "Send a template"}
          </DialogTitle>
          <DialogDescription>
            {selected
              ? "Fill in the variables and check the preview before sending."
              : "Approved templates can be sent at any time, even after the 24-hour window."}
          </DialogDescription>
        </DialogHeader>

        {!selected ? (
          <div className="p-4">
            <div className="relative mb-3">
              <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search templates"
                aria-label="Search templates"
                className="h-9 pl-9 text-sm"
              />
            </div>
            <ScrollArea className="h-80">
              {isLoading ? (
                <div className="space-y-2">
                  {Array.from({ length: 4 }, (_, i) => (
                    <Skeleton key={i} className="h-16 w-full" />
                  ))}
                </div>
              ) : approved.length === 0 ? (
                <div className="py-12 text-center text-sm text-muted-foreground">
                  No approved templates found.{" "}
                  <Link href="/templates" className="font-medium text-brand-ink underline-offset-4 hover:underline">
                    Sync templates from Meta
                  </Link>
                </div>
              ) : (
                <ul className="space-y-1.5 pr-3">
                  {approved.map((template) => {
                    const reason = unsupportedReason(template);
                    return (
                      <li key={template.id}>
                        <button
                          type="button"
                          disabled={!!reason}
                          onClick={() => setSelected(template)}
                          className={cn(
                            "w-full border p-3 text-left transition-colors",
                            reason ? "cursor-not-allowed opacity-60" : "hover:border-signal-400 hover:bg-muted/50",
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="truncate text-sm font-medium">{prettyName(template.name)}</p>
                            <span className="shrink-0 font-mono text-[10px] text-muted-foreground uppercase">
                              {template.language} · {template.category?.toLowerCase()}
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                            {reason ? `Can't send from here: ${reason}.` : component(template, "BODY")?.text}
                          </p>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </ScrollArea>
          </div>
        ) : (
          <div className="grid md:grid-cols-2">
            <div className="space-y-3 p-4">
              {fields.length === 0 ? (
                <p className="text-sm text-muted-foreground">This template has no variables. It&apos;s ready to send.</p>
              ) : (
                fields.map((field, index) => (
                  <div key={field.id} className="space-y-1.5">
                    <Label htmlFor={field.id} className="font-mono text-xs">
                      {field.label}
                    </Label>
                    <Input
                      id={field.id}
                      autoFocus={index === 0}
                      value={values[field.id] ?? ""}
                      onChange={(e) => setValues((prev) => ({ ...prev, [field.id]: e.target.value }))}
                      className="h-9 text-sm"
                    />
                  </div>
                ))
              )}
            </div>
            <div className="border-t md:border-t-0 md:border-l">
              <TemplatePreview template={selected} values={values} />
            </div>
          </div>
        )}

        <DialogFooter className="m-0 border-t p-4">
          {selected && (
            <Button variant="ghost" className="mr-auto" onClick={() => setSelected(null)}>
              <ArrowLeftIcon /> All templates
            </Button>
          )}
          <Button variant="outline" onClick={() => close(false)}>
            Cancel
          </Button>
          {selected && (
            <Button
              disabled={missing || sending}
              onClick={() => onSend(buildTemplateMessage(selected, values))}
              className="bg-signal-400 text-navy-800 hover:bg-signal-500"
            >
              {sending ? <CircleNotchIcon className="animate-spin" /> : <PaperPlaneRightIcon weight="fill" />}
              Send template
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
