"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig } from "motion/react";
import { ArrowDown, MessageSquareText, RotateCcw, X } from "lucide-react";
import { getReply } from "@/lib/assistant/client";
import type { ChatMessage } from "@/lib/assistant/types";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Composer } from "./Composer";
import { Chip } from "./Chip";
import { HomeDataProvider, type HomeData } from "./home-data";
import { AssistantAvatar, MessageList } from "./MessageList";
import { placeholders, starters } from "./starters";

const uid = () => Math.random().toString(36).slice(2, 10);
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const TALK = "I'd like to talk to the team";

/**
 * Homepage hero: a ChatGPT-style prompt. Asking anything opens the
 * conversation as its own full screen (a modal <dialog>), so the page
 * below stays a normal, crawlable website. Closing keeps the thread.
 */
export function HomeChat({ data }: { data: HomeData }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [heroInput, setHeroInput] = useState("");
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [open, setOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const rootRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const composerRef = useRef<HTMLTextAreaElement>(null);
  const stickToBottom = useRef(true);
  const scrolledToAnswer = useRef<string | null>(null);
  const runId = useRef(0);
  const timers = useRef<number[]>([]);

  // The intro can always be cut short: the first tap or key press shows everything at once.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const stop = () => {
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
    const skip = () => {
      root.dataset.intro = "skip";
      stop();
    };
    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    return stop;
  }, []);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Open/close the conversation screen
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      requestAnimationFrame(() => {
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) composerRef.current?.focus({ preventScroll: true });
      });
    }
    if (!open && d.open) d.close();
  }, [open]);

  // Follow the answer while it streams, unless the visitor scrolled up to read.
  // When a finished answer brings a UI block, bring the start of that answer into view instead.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || messages.length === 0) return;
    const last = messages[messages.length - 1];
    if (last?.role === "assistant" && !last.streaming && last.block && scrolledToAnswer.current !== last.id) {
      scrolledToAnswer.current = last.id;
      requestAnimationFrame(() =>
        document.getElementById(`msg-${last.id}`)?.scrollIntoView({
          block: "start",
          behavior: prefersReducedMotion() ? "auto" : "smooth",
        }),
      );
      return;
    }
    if (stickToBottom.current) el.scrollTop = el.scrollHeight;
  }, [messages, thinking]);

  const later = (ms: number) =>
    new Promise<void>((resolve) => {
      timers.current.push(window.setTimeout(resolve, ms));
    });

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim();
      if (!text || busy) return;
      const run = ++runId.current;
      const history = messages;

      setOpen(true);
      stickToBottom.current = true;
      setMessages((m) => [...m, { id: uid(), role: "user", text }]);
      setInput("");
      setHeroInput("");
      setBusy(true);
      setThinking(true);
      setAnnouncement("");

      const reduce = prefersReducedMotion();
      const [reply] = await Promise.all([getReply(text, history), later(reduce ? 0 : 600)]);
      if (run !== runId.current) return;
      setThinking(false);

      const id = uid();
      const finish = () => {
        setMessages((m) =>
          m.map((msg) =>
            msg.id === id
              ? { ...msg, text: reply.text, streaming: false, block: reply.block, suggestions: reply.suggestions }
              : msg,
          ),
        );
        setBusy(false);
        setAnnouncement(reply.text);
      };

      if (reduce) {
        setMessages((m) => [...m, { id, role: "assistant", text: reply.text }]);
        finish();
        return;
      }

      // Reveal word by word; long answers reveal several words per tick so none takes more than ~1.5s.
      const tokens = reply.text.split(/(\s+)/);
      const perTick = Math.max(2, Math.ceil(tokens.length / 70));
      let shown = 0;
      setMessages((m) => [...m, { id, role: "assistant", text: "", streaming: true }]);

      const tick = () => {
        if (run !== runId.current) return;
        shown = Math.min(tokens.length, shown + perTick);
        if (shown >= tokens.length) return finish();
        const partial = tokens.slice(0, shown).join("");
        setMessages((m) => m.map((msg) => (msg.id === id ? { ...msg, text: partial } : msg)));
        timers.current.push(window.setTimeout(tick, 22));
      };
      tick();
    },
    [busy, messages],
  );

  const newChat = useCallback(() => {
    runId.current++;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    scrolledToAnswer.current = null;
    setMessages([]);
    setInput("");
    setBusy(false);
    setThinking(false);
    setAnnouncement("");
    setOpen(false);
  }, []);

  const hasConversation = messages.length > 0;
  const step = (i: number) => ({ "--i": i }) as React.CSSProperties;

  return (
    <HomeDataProvider value={data}>
      <MotionConfig reducedMotion="user">
        {/* data-intro is set before paint by the inline script in page.tsx */}
        <div ref={rootRef} id="intro-root" data-intro="full" suppressHydrationWarning>
          <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
            <div
              aria-hidden="true"
              className="bg-dots absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_45%,black,transparent)]"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-[-30%] left-1/2 -z-10 h-[60%] w-[min(900px,120%)] -translate-x-1/2 rounded-full bg-brand opacity-[0.08] blur-[120px] dark:opacity-[0.14]"
            />

            <div className="container-page flex flex-1 flex-col items-center justify-center pb-24 pt-32 text-center md:pt-36">
              <button
                type="button"
                onClick={() => send("What can you do?")}
                className="rise group mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-bg/60 py-1 pl-1.5 pr-3.5 text-[13px] text-fg-muted backdrop-blur transition-colors hover:border-border-strong hover:text-fg"
              >
                <span className="rounded-full bg-brand-tint px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wide text-brand-text">
                  New
                </span>
                Meet the Alterera assistant
              </button>

              <SplitHeading
                as="h1"
                trigger="load"
                delay={0.05}
                className="max-w-4xl text-balance text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] text-fg sm:text-6xl md:text-7xl"
              >
                What should we build together?
              </SplitHeading>

              <p className="rise mt-6 max-w-xl text-pretty text-base text-fg-muted md:text-lg" style={step(3)}>
                Software, AI and cloud for growing businesses. Ask anything: see our work, plan your project, or talk
                to a person.
              </p>

              <div className="rise mt-10 w-full max-w-2xl" style={step(4)}>
                <Composer
                  id="hero-composer"
                  size="lg"
                  autoFocus
                  value={heroInput}
                  onChange={setHeroInput}
                  onSubmit={() => send(heroInput)}
                  busy={busy}
                  placeholders={placeholders}
                />
              </div>

              <div
                className="rise no-scrollbar -mx-5 mt-5 flex w-[calc(100%+2.5rem)] max-w-2xl gap-2 overflow-x-auto px-5 sm:mx-0 sm:w-auto sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
                style={step(5)}
              >
                {hasConversation ? (
                  <Chip onClick={() => setOpen(true)} className="border-fg text-fg">
                    <MessageSquareText aria-hidden="true" />
                    Continue your conversation
                  </Chip>
                ) : (
                  starters.map((s) => (
                    <Chip key={s.label} onClick={() => send(s.prompt)}>
                      <s.icon aria-hidden="true" />
                      {s.label}
                    </Chip>
                  ))
                )}
              </div>
            </div>

            <a
              href="#explore"
              className="rise absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-fg-subtle transition-colors hover:text-fg md:inline-flex"
              style={step(7)}
            >
              <ArrowDown aria-hidden="true" className="size-3.5 motion-safe:animate-bounce" />
              <span className="label-mono">Explore</span>
            </a>
          </section>
        </div>

        {/* The conversation, full screen */}
        <dialog
          ref={dialogRef}
          aria-label="Chat with Alterera"
          onClose={() => setOpen(false)}
          className="sheet chat"
        >
          <div className="flex h-full flex-col">
            <header className="flex h-16 shrink-0 items-center justify-between border-b border-border px-3 pt-[env(safe-area-inset-top)] sm:px-5">
              <div className="flex items-center gap-2.5">
                <AssistantAvatar />
                <div className="leading-tight">
                  <p className="text-sm font-medium text-fg">Alterera</p>
                  <p className="text-xs text-fg-subtle">Preview · guided answers</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => send(TALK)}
                  className="hidden h-9 items-center rounded-full px-3.5 text-sm text-fg-muted transition-colors hover:bg-muted hover:text-fg sm:inline-flex"
                >
                  Talk to a person
                </button>
                <button
                  type="button"
                  onClick={newChat}
                  aria-label="New chat"
                  className="grid size-10 place-items-center rounded-full text-fg-muted transition-colors hover:bg-muted hover:text-fg"
                >
                  <RotateCcw aria-hidden="true" className="size-[18px]" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="grid size-10 place-items-center rounded-full text-fg transition-colors hover:bg-muted"
                >
                  <X aria-hidden="true" className="size-5" />
                </button>
              </div>
            </header>

            <div
              ref={scrollRef}
              onScroll={(e) => {
                const el = e.currentTarget;
                stickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 140;
              }}
              className="flex-1 overflow-y-auto overscroll-contain py-8 [overflow-anchor:none] [scrollbar-width:thin]"
            >
              <MessageList messages={messages} thinking={thinking} onAsk={send} busy={busy} />
            </div>

            <div className="shrink-0 px-3 pb-[max(env(safe-area-inset-bottom),12px)] pt-2 sm:px-4">
              <div className="mx-auto w-full max-w-3xl">
                <Composer ref={composerRef} value={input} onChange={setInput} onSubmit={() => send(input)} busy={busy} />
                <p className="mt-2 text-center text-[11.5px] leading-snug text-fg-subtle">
                  Preview<span className="max-sm:hidden">: answers come from a guided set of topics</span>.{" "}
                  <button
                    type="button"
                    onClick={() => send(TALK)}
                    className="font-medium text-fg-muted underline decoration-border-strong underline-offset-2 hover:text-fg"
                  >
                    Talk to a person
                  </button>
                </p>
              </div>
            </div>
          </div>
        </dialog>

        <p aria-live="polite" className="sr-only">
          {announcement}
        </p>
      </MotionConfig>
    </HomeDataProvider>
  );
}
