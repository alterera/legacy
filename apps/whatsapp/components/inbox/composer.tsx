"use client";

import { useRef, useState } from "react";
import { FileTextIcon, LockSimpleIcon, PaperPlaneRightIcon } from "@phosphor-icons/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useSendMessage } from "@/lib/client/queries";
import type { MessagingWindow, SendMessageInput } from "@/lib/types";
import { TemplatePicker } from "./template-picker";

const MAX_LENGTH = 4096;

export function Composer({
  conversationId,
  window,
  onSent,
}: {
  conversationId: string;
  window: MessagingWindow;
  onSent: () => void;
}) {
  const [text, setText] = useState("");
  const [pickerOpen, setPickerOpen] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const send = useSendMessage(conversationId);

  function submit(input: SendMessageInput, after?: () => void) {
    onSent();
    send.mutate(
      { input, idempotencyKey: crypto.randomUUID() },
      {
        onSuccess: (message) => {
          if (message.status === "failed") {
            toast.error(message.errorMessage ?? "WhatsApp rejected the message.");
          }
          after?.();
        },
        onError: (error) => toast.error(error.message),
      },
    );
  }

  function sendText() {
    const body = text.trim();
    if (!body || send.isPending) return;
    setText("");
    submit({ type: "text", body }, () => textareaRef.current?.focus());
  }

  if (!window.isOpen) {
    return (
      <>
        <div className="flex flex-col gap-3 border-t bg-card p-4 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-start gap-3">
            <span className="grid size-9 shrink-0 place-items-center bg-amber-500/15 text-amber-700 dark:text-amber-300">
              <LockSimpleIcon weight="duotone" className="size-5" />
            </span>
            <div>
              <p className="text-sm font-medium">The 24-hour reply window is closed</p>
              <p className="text-xs text-muted-foreground">
                WhatsApp only allows approved templates until the customer writes again.
              </p>
            </div>
          </div>
          <Button size="lg" className="h-9 px-4 text-sm" onClick={() => setPickerOpen(true)}>
            <FileTextIcon /> Send a template
          </Button>
        </div>
        <TemplatePicker
          open={pickerOpen}
          onOpenChange={setPickerOpen}
          sending={send.isPending}
          onSend={(input) => submit(input, () => setPickerOpen(false))}
        />
      </>
    );
  }

  return (
    <>
      <form
        className="flex items-end gap-2 border-t bg-card p-3"
        onSubmit={(event) => {
          event.preventDefault();
          sendText();
        }}
      >
        <Button
          type="button"
          variant="ghost"
          size="icon-lg"
          onClick={() => setPickerOpen(true)}
          aria-label="Send a template"
          title="Send a template"
        >
          <FileTextIcon className="size-5" />
        </Button>
        <div className="relative flex-1">
          <Textarea
            ref={textareaRef}
            value={text}
            onChange={(event) => setText(event.target.value.slice(0, MAX_LENGTH))}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                event.preventDefault();
                sendText();
              }
            }}
            placeholder="Type a message"
            aria-label="Message"
            rows={1}
            className="max-h-40 min-h-10 resize-none py-2.5 text-sm"
          />
          {text.length > MAX_LENGTH - 200 && (
            <span className="absolute right-2 bottom-1 font-mono text-[10px] text-muted-foreground">
              {text.length}/{MAX_LENGTH}
            </span>
          )}
        </div>
        <Button
          type="submit"
          size="icon-lg"
          disabled={!text.trim() || send.isPending}
          aria-label="Send message"
          className="bg-signal-400 text-navy-800 hover:bg-signal-500"
        >
          <PaperPlaneRightIcon weight="fill" className="size-5" />
        </Button>
      </form>
      <TemplatePicker
        open={pickerOpen}
        onOpenChange={setPickerOpen}
        sending={send.isPending}
        onSend={(input) => submit(input, () => setPickerOpen(false))}
      />
    </>
  );
}
