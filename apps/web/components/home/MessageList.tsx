"use client";

import type { ChatMessage } from "@/lib/assistant/types";
import { LogoMark } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";
import { RenderBlock } from "./blocks";
import { Chip } from "./Chip";

/** The assistant's avatar: the brand mark. */
export function AssistantAvatar({ className }: { className?: string }) {
  return <LogoMark className={cn("size-7 rounded-full", className)} />;
}

function Thinking() {
  return (
    <div className="flex items-center gap-3" aria-label="Alterera is typing">
      <AssistantAvatar />
      <span className="flex gap-1" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-1.5 rounded-full bg-fg-subtle motion-safe:animate-bounce"
            style={{ animationDelay: `${i * 120}ms` }}
          />
        ))}
      </span>
    </div>
  );
}

interface MessageListProps {
  messages: ChatMessage[];
  thinking: boolean;
  onAsk: (prompt: string) => void;
  busy: boolean;
}

export function MessageList({ messages, thinking, onAsk, busy }: MessageListProps) {
  return (
    <div role="log" aria-label="Conversation" className="mx-auto w-full max-w-3xl space-y-8 px-4 sm:px-6">
      {messages.map((m, index) =>
        m.role === "user" ? (
          <div key={m.id} id={`msg-${m.id}`} className="flex justify-end motion-safe:animate-fade-up">
            <p className="max-w-[85%] whitespace-pre-wrap break-words rounded-[22px] rounded-br-md bg-muted px-4 py-2.5 text-[15px] leading-relaxed text-fg">
              {m.text}
            </p>
          </div>
        ) : (
          <article key={m.id} id={`msg-${m.id}`} aria-label="Alterera" className="flex scroll-mt-20 gap-3">
            <AssistantAvatar className="mt-0.5" />
            <div className="min-w-0 flex-1 space-y-4">
              <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-fg">
                {m.text}
                {m.streaming && (
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-block size-2.5 translate-y-[-1px] rounded-full bg-brand animate-[caret-blink_1s_steps(1)_infinite]"
                  />
                )}
              </p>
              {!m.streaming && m.block && (
                <div className="motion-safe:animate-fade-up">
                  <RenderBlock block={m.block} onAsk={onAsk} />
                </div>
              )}
              {/* Only the latest answer offers follow-ups, so old chips don't pile up */}
              {!m.streaming && m.suggestions && index === messages.length - 1 && (
                <div className="flex flex-wrap gap-2 motion-safe:animate-fade-up">
                  {m.suggestions.map((s) => (
                    <Chip key={s} onClick={() => onAsk(s)} disabled={busy}>
                      {s}
                    </Chip>
                  ))}
                </div>
              )}
            </div>
          </article>
        ),
      )}
      {thinking && <Thinking />}
    </div>
  );
}
