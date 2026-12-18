"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChatsCircleIcon } from "@phosphor-icons/react";
import { useMediaQuery } from "@/hooks/use-client-values";
import { useConversation, useMarkRead } from "@/lib/client/queries";
import { cn } from "@/lib/utils";
import { ChatView } from "./chat-view";
import { ContactPanel } from "./contact-panel";
import { ConversationList, FILTERS, type InboxFilter } from "./conversation-list";

export function Inbox() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selectedId = searchParams.get("c");
  const filterParam = searchParams.get("filter") as InboxFilter | null;
  const filter: InboxFilter = FILTERS.some((f) => f.value === filterParam) ? filterParam! : "open";
  // Contact panel: "auto" shows it only where there's room (2xl); the header
  // button switches it explicitly open or closed.
  const [panel, setPanel] = useState<"auto" | "open" | "closed">("auto");
  const wide = useMediaQuery("(min-width: 1536px)");
  const contactOpen = panel === "open" || (panel === "auto" && wide);

  const setParams = useCallback(
    (changes: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(changes)) {
        if (value === null) params.delete(key);
        else params.set(key, value);
      }
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  // Opening a chat (or a new message arriving while it's open) marks it read.
  const { data: conversation } = useConversation(selectedId);
  const markRead = useMarkRead();
  const { mutate: markReadMutate } = markRead;
  const unread = conversation?.unreadCount ?? 0;
  useEffect(() => {
    if (selectedId && unread > 0 && document.visibilityState === "visible") {
      markReadMutate(selectedId);
    }
  }, [selectedId, unread, markReadMutate]);

  return (
    <div className="flex min-h-0 flex-1">
      {/* Column 1: conversation list (full width on mobile until a chat is open) */}
      <div
        className={cn(
          "flex w-full min-w-0 flex-col border-r bg-card md:w-80 md:shrink-0 lg:w-96",
          selectedId && "hidden md:flex",
        )}
      >
        <ConversationList
          filter={filter}
          selectedId={selectedId}
          onFilterChange={(value) => setParams({ filter: value === "open" ? null : value })}
          onSelect={(id) => setParams({ c: id })}
        />
      </div>

      {/* Column 2: the open chat */}
      <div className={cn("min-w-0 flex-1 flex-col", selectedId ? "flex" : "hidden md:flex")}>
        {selectedId ? (
          <ChatView
            key={selectedId}
            conversationId={selectedId}
            onBack={() => setParams({ c: null })}
            contactOpen={contactOpen}
            onToggleContact={() => setPanel(contactOpen ? "closed" : "open")}
          />
        ) : (
          <EmptyChat />
        )}
      </div>

      {/* Column 3: contact details (extra-wide screens, or toggled on from lg) */}
      {selectedId && panel !== "closed" && conversation && (
        <aside
          className={cn(
            "hidden w-72 shrink-0 border-l bg-card",
            panel === "open" ? "lg:block" : "2xl:block",
          )}
        >
          <ContactPanel conversation={conversation} />
        </aside>
      )}
    </div>
  );
}

function EmptyChat() {
  return (
    <div className="chat-wallpaper flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <span className="grid size-16 place-items-center bg-card text-brand-ink shadow-sm">
        <ChatsCircleIcon weight="duotone" className="size-8" />
      </span>
      <div className="space-y-1">
        <p className="font-heading text-base font-semibold">Pick a conversation</p>
        <p className="max-w-xs text-sm text-muted-foreground">
          Choose a chat from the list to read the messages and reply as Alterera.
        </p>
      </div>
    </div>
  );
}
