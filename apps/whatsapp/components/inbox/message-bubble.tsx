import {
  CheckIcon,
  ChecksIcon,
  ClockIcon,
  FileTextIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import { messageText, timeOfDay } from "@/lib/format";
import type { Message, MessageStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const STATUS_LABEL: Record<MessageStatus, string> = {
  pending: "Sending",
  sent: "Sent",
  delivered: "Delivered",
  read: "Read",
  failed: "Not delivered",
};

function StatusTick({ status }: { status: MessageStatus }) {
  const label = STATUS_LABEL[status];
  const common = "size-3.5 shrink-0";
  switch (status) {
    case "pending":
      return <ClockIcon aria-label={label} className={cn(common, "opacity-70")} />;
    case "sent":
      return <CheckIcon aria-label={label} weight="bold" className={cn(common, "opacity-70")} />;
    case "delivered":
      return <ChecksIcon aria-label={label} weight="bold" className={cn(common, "opacity-70")} />;
    case "read":
      return <ChecksIcon aria-label={label} weight="bold" className={cn(common, "text-sky-600 dark:text-sky-400")} />;
    case "failed":
      return <WarningCircleIcon aria-label={label} weight="fill" className={cn(common, "text-destructive")} />;
  }
}

export function MessageBubble({ message }: { message: Message }) {
  const outbound = message.direction === "outbound";
  const { text, label } = messageText(message);
  const sentBy = (message.content.sentBy as { email?: string } | undefined)?.email;

  return (
    <div className={cn("flex", outbound ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "relative max-w-[85%] px-3 pt-2 pb-1.5 text-sm shadow-[0_1px_0.5px_rgb(0_0_0/0.08)] sm:max-w-[70%]",
          outbound ? "bg-bubble-out" : "bg-bubble-in",
          message.status === "failed" && "ring-1 ring-destructive/50",
        )}
      >
        {label && (
          <p className="mb-1 flex items-center gap-1 font-mono text-[10px] tracking-wide text-muted-foreground uppercase">
            {message.type === "template" && <FileTextIcon className="size-3" />}
            {label}
          </p>
        )}
        {text && (
          <p className={cn("break-words whitespace-pre-wrap", message.type === "template" && "font-mono text-xs")}>
            {text}
          </p>
        )}

        <div className="mt-1 flex items-center justify-end gap-1.5 text-[10px] text-muted-foreground">
          {outbound && sentBy && <span className="truncate">{sentBy.split("@")[0]} ·</span>}
          <time dateTime={message.createdAt} className="font-mono">
            {timeOfDay(message.createdAt)}
          </time>
          {outbound && <StatusTick status={message.status} />}
        </div>

        {message.status === "failed" && (
          <p className="mt-1 border-t border-destructive/20 pt-1 text-xs text-destructive">
            {message.errorMessage ?? "WhatsApp couldn't deliver this message."}
            {message.errorCode && <span className="font-mono"> ({message.errorCode})</span>}
          </p>
        )}
      </div>
    </div>
  );
}
