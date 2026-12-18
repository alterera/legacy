"use client";

import { Fragment, useEffect, useLayoutEffect, useRef } from "react";
import { isSameDay } from "date-fns";
import { ArrowLeftIcon, ClockIcon, InfoIcon, LockSimpleIcon } from "@phosphor-icons/react";
import { toast } from "sonner";
import { ContactAvatar } from "@/components/contact-avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useNow } from "@/hooks/use-client-values";
import {
  useCanReply,
  useConversation,
  useMessages,
  useUpdateConversationStatus,
} from "@/lib/client/queries";
import { contactName, dayLabel, formatPhone } from "@/lib/format";
import type { ConversationStatus, MessagingWindow } from "@/lib/types";
import { Composer } from "./composer";
import { MessageBubble } from "./message-bubble";

const STATUS_OPTIONS: Array<{ value: ConversationStatus; label: string }> = [
  { value: "open", label: "Open" },
  { value: "closed", label: "Closed" },
  { value: "archived", label: "Archived" },
];

export function ChatView({
  conversationId,
  onBack,
  contactOpen,
  onToggleContact,
}: {
  conversationId: string;
  onBack: () => void;
  contactOpen: boolean;
  onToggleContact: () => void;
}) {
  const { data: conversation, error } = useConversation(conversationId);
  const {
    data: messages,
    isLoading,
    isError: messagesFailed,
    refetch: refetchMessages,
  } = useMessages(conversationId);
  const canReply = useCanReply();
  const updateStatus = useUpdateConversationStatus();

  const scrollRef = useRef<HTMLDivElement>(null);
  const stickToBottom = useRef(true);
  const items = messages?.items ?? [];
  const lastId = items.at(-1)?.id;

  // Follow new messages only if the reader is already at the bottom.
  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    stickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
  };

  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (el && stickToBottom.current) el.scrollTop = el.scrollHeight;
  }, [lastId, items.length]);

  useEffect(() => {
    if (error) toast.error(`Couldn't open this chat: ${error.message}`);
  }, [error]);

  const identity = conversation?.channelIdentity;
  const name = identity ? contactName(identity) : "";

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {/* Header */}
      <div className="flex h-16 shrink-0 items-center gap-3 border-b bg-card px-3 md:px-4">
        <Button variant="ghost" size="icon" className="md:hidden" onClick={onBack} aria-label="Back to conversations">
          <ArrowLeftIcon />
        </Button>
        {identity ? (
          <>
            <ContactAvatar name={name} seed={identity.waId} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{name}</p>
              <div className="flex min-w-0 items-center gap-2">
                <p className="shrink-0 font-mono text-xs text-muted-foreground">{formatPhone(identity.waId)}</p>
                {conversation && (
                  <span className="hidden min-w-0 sm:inline-flex">
                    <WindowBadge window={conversation.messagingWindow} />
                  </span>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-1 items-center gap-3">
            <Skeleton className="size-10" />
            <div className="space-y-2">
              <Skeleton className="h-3.5 w-32" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
        )}

        {conversation && canReply && (
          <Select
            items={STATUS_OPTIONS}
            value={conversation.status}
            onValueChange={(value) =>
              updateStatus.mutate(
                { id: conversation.id, status: value as ConversationStatus },
                {
                  onSuccess: () => toast.success(`Chat marked as ${value}`),
                  onError: (e) => toast.error(e.message),
                },
              )
            }
          >
            <SelectTrigger size="sm" className="w-28" aria-label="Conversation status">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
        <Button
          variant={contactOpen ? "secondary" : "ghost"}
          size="icon"
          className="hidden lg:inline-flex"
          onClick={onToggleContact}
          aria-label={contactOpen ? "Hide contact details" : "Show contact details"}
          aria-pressed={contactOpen}
        >
          <InfoIcon />
        </Button>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        onScroll={onScroll}
        className="chat-wallpaper min-h-0 flex-1 overflow-y-auto px-3 py-4 md:px-8"
        aria-live="polite"
        aria-label="Messages"
      >
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-12 w-2/3" />
            <Skeleton className="ml-auto h-10 w-1/2" />
            <Skeleton className="h-16 w-3/5" />
          </div>
        ) : messagesFailed && !messages ? (
          <div
            role="alert"
            className="mx-auto mt-10 flex w-fit flex-col items-center gap-2 bg-card px-4 py-3 text-center text-xs shadow-sm"
          >
            <p className="text-muted-foreground">Couldn&apos;t load the messages.</p>
            <Button size="sm" variant="outline" onClick={() => void refetchMessages()}>
              Retry
            </Button>
          </div>
        ) : items.length === 0 ? (
          <p className="mx-auto mt-10 w-fit bg-card px-3 py-1.5 text-xs text-muted-foreground shadow-sm">
            No messages in this conversation yet.
          </p>
        ) : (
          <div className="mx-auto max-w-3xl space-y-1.5">
            {messages && messages.meta.total > items.length && (
              <p className="mx-auto mb-3 w-fit bg-card/80 px-3 py-1 text-[11px] text-muted-foreground">
                Showing the latest {items.length} of {messages.meta.total} messages
              </p>
            )}
            {items.map((message, index) => {
              const date = new Date(message.createdAt);
              const previous = items[index - 1];
              const newDay = !previous || !isSameDay(new Date(previous.createdAt), date);
              return (
                <Fragment key={message.id}>
                  {newDay && (
                    <div className="sticky top-0 z-10 flex justify-center py-2">
                      <span className="bg-card px-3 py-1 font-mono text-[10px] tracking-wider text-muted-foreground uppercase shadow-sm">
                        {dayLabel(date)}
                      </span>
                    </div>
                  )}
                  <MessageBubble message={message} />
                </Fragment>
              );
            })}
          </div>
        )}
      </div>

      {/* Reply box */}
      {conversation &&
        (canReply ? (
          <Composer
            conversationId={conversationId}
            window={conversation.messagingWindow}
            onSent={() => {
              stickToBottom.current = true;
            }}
          />
        ) : (
          <div className="flex items-center justify-center gap-2 border-t bg-card p-4 text-xs text-muted-foreground">
            <LockSimpleIcon className="size-4" />
            You have view-only access. Ask an admin for the operator role to reply.
          </div>
        ))}
    </div>
  );
}

function WindowBadge({ window }: { window: MessagingWindow }) {
  const now = useNow();
  if (!window.isOpen || !window.expiresAt) {
    return (
      <Badge variant="outline" className="h-5 gap-1 font-mono text-[10px] text-muted-foreground">
        <LockSimpleIcon className="size-3" /> Window closed
      </Badge>
    );
  }
  const hoursLeft = Math.max(1, Math.ceil((new Date(window.expiresAt).getTime() - now) / 3_600_000));
  return (
    <Badge className="h-5 gap-1 bg-signal-400/15 font-mono text-[10px] text-brand-ink">
      <ClockIcon className="size-3" /> {hoursLeft}h left to reply
    </Badge>
  );
}
