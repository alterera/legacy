"use client";

import { useEffect, useState } from "react";
import { MagnifyingGlassIcon, TrayIcon, XIcon } from "@phosphor-icons/react";
import { ContactAvatar } from "@/components/contact-avatar";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { useConversations, type ConversationFilters } from "@/lib/client/queries";
import { contactName, listTime } from "@/lib/format";
import type { Conversation } from "@/lib/types";
import { cn } from "@/lib/utils";

export type InboxFilter = "open" | "unread" | "closed" | "archived" | "all";

export const FILTERS: Array<{ value: InboxFilter; label: string }> = [
  { value: "open", label: "Open" },
  { value: "unread", label: "Unread" },
  { value: "closed", label: "Closed" },
  { value: "archived", label: "Archived" },
  { value: "all", label: "All" },
];

function toQuery(filter: InboxFilter, search: string): ConversationFilters {
  if (filter === "unread") return { search, unread: true };
  return { search, status: filter };
}

function useDebounced<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

export function ConversationList({
  filter,
  selectedId,
  onFilterChange,
  onSelect,
}: {
  filter: InboxFilter;
  selectedId: string | null;
  onFilterChange: (filter: InboxFilter) => void;
  onSelect: (id: string) => void;
}) {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounced(search);
  const { data, isLoading, error } = useConversations(toQuery(filter, debouncedSearch));
  const items = data?.items ?? [];

  return (
    <>
      <div className="space-y-3 border-b p-3">
        <div className="relative">
          <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search name, number or message"
            aria-label="Search conversations"
            className="h-9 pr-8 pl-9 text-sm"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2 grid size-6 -translate-y-1/2 place-items-center text-muted-foreground hover:text-foreground"
            >
              <XIcon className="size-3.5" />
            </button>
          )}
        </div>
        <div role="tablist" aria-label="Filter conversations" className="flex gap-1 overflow-x-auto">
          {FILTERS.map((item) => (
            <button
              key={item.value}
              type="button"
              role="tab"
              aria-selected={filter === item.value}
              onClick={() => onFilterChange(item.value)}
              className={cn(
                "h-7 shrink-0 px-2.5 font-mono text-[11px] tracking-wide uppercase transition-colors",
                filter === item.value
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <ScrollArea className="min-h-0 flex-1">
        {isLoading ? (
          <div className="space-y-1 p-2">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="flex items-center gap-3 p-2">
                <Skeleton className="size-10" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-3.5 w-2/3" />
                  <Skeleton className="h-3 w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <p className="p-6 text-center text-sm text-destructive">{error.message}</p>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center gap-2 px-6 py-16 text-center">
            <TrayIcon weight="duotone" className="size-8 text-muted-foreground" />
            <p className="text-sm font-medium">
              {debouncedSearch ? "No matches" : "Nothing here"}
            </p>
            <p className="text-xs text-muted-foreground">
              {debouncedSearch
                ? `No conversations match “${debouncedSearch}”.`
                : "Conversations appear when a customer messages your number."}
            </p>
          </div>
        ) : (
          <ul className="p-1.5">
            {items.map((conversation) => (
              <ConversationRow
                key={conversation.id}
                conversation={conversation}
                selected={conversation.id === selectedId}
                onSelect={() => onSelect(conversation.id)}
              />
            ))}
          </ul>
        )}
        {data && data.meta.total > items.length && (
          <p className="px-4 pb-4 text-center text-xs text-muted-foreground">
            Showing the latest {items.length} of {data.meta.total}. Search to find older chats.
          </p>
        )}
      </ScrollArea>
    </>
  );
}

function ConversationRow({
  conversation,
  selected,
  onSelect,
}: {
  conversation: Conversation;
  selected: boolean;
  onSelect: () => void;
}) {
  const name = contactName(conversation.channelIdentity);
  const unread = conversation.unreadCount > 0;

  return (
    <li>
      <button
        type="button"
        onClick={onSelect}
        aria-current={selected || undefined}
        className={cn(
          "relative flex w-full items-center gap-3 px-2.5 py-2.5 text-left transition-colors",
          selected ? "bg-muted" : "hover:bg-muted/60",
        )}
      >
        {selected && <span aria-hidden className="absolute inset-y-1 left-0 w-0.5 bg-signal-400" />}
        <ContactAvatar name={name} seed={conversation.channelIdentity.waId} />
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <p className={cn("truncate text-sm", unread ? "font-semibold" : "font-medium")}>{name}</p>
            <span
              className={cn(
                "shrink-0 font-mono text-[11px]",
                unread ? "font-semibold text-brand-ink" : "text-muted-foreground",
              )}
            >
              {listTime(conversation.lastMessageAt)}
            </span>
          </div>
          <div className="mt-0.5 flex items-center justify-between gap-2">
            <p
              className={cn(
                "truncate text-xs",
                unread ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {conversation.lastMessagePreview ?? "No messages yet"}
            </p>
            {unread ? (
              <span className="grid h-5 min-w-5 shrink-0 place-items-center bg-signal-400 px-1 font-mono text-[10px] font-semibold text-navy-800">
                {conversation.unreadCount > 99 ? "99+" : conversation.unreadCount}
              </span>
            ) : conversation.status !== "open" ? (
              <span className="shrink-0 font-mono text-[10px] text-muted-foreground uppercase">
                {conversation.status}
              </span>
            ) : null}
          </div>
        </div>
      </button>
    </li>
  );
}
