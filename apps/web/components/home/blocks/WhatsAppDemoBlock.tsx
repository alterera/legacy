"use client";

import { useEffect, useRef, useState } from "react";
import { BadgeCheck, Check, CheckCheck, Play, RotateCcw, ShieldCheck } from "lucide-react";
import { ctaClass } from "@/components/site/CtaLink";
import { cn } from "@/lib/utils";

type Stage = "idle" | "calling" | "sent" | "delivered" | "read";

const ORDER: Stage[] = ["idle", "calling", "sent", "delivered", "read"];
const STEPS: Array<{ stage: Stage; label: string; detail: string }> = [
  { stage: "calling", label: "Your app calls the API", detail: "One request with the phone number and code" },
  { stage: "sent", label: "Sent on WhatsApp", detail: "Approved template, official Business Platform" },
  { stage: "delivered", label: "Delivered", detail: "Delivery status comes back to your app" },
  { stage: "read", label: "Read", detail: "You know the customer saw it" },
];

const randomCode = () => String(Math.floor(100000 + Math.random() * 900000));
const now = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

/** Product simulation: shows the OTP flow without sending anything. */
export function WhatsAppDemoBlock() {
  const [stage, setStage] = useState<Stage>("idle");
  const [code, setCode] = useState<string>();
  const [time, setTime] = useState("");
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const run = () => {
    timers.current.forEach(clearTimeout);
    setCode(randomCode());
    setTime(now());
    setStage("calling");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const at = (ms: number, s: Stage) => timers.current.push(window.setTimeout(() => setStage(s), reduce ? 0 : ms));
    at(700, "sent");
    at(1500, "delivered");
    at(2800, "read");
  };

  const reached = (s: Stage) => ORDER.indexOf(stage) >= ORDER.indexOf(s);
  const showMessage = reached("sent");

  return (
    <section aria-label="WhatsApp OTP simulation" className="card overflow-hidden">
      <div className="grid gap-5 p-4 sm:grid-cols-[1fr_auto] sm:p-5">
        {/* Flow */}
        <div className="flex flex-col">
          <p className="label-mono text-fg-subtle">Alterera Messaging · Simulation</p>
          <h3 className="mt-1 text-lg font-semibold tracking-tight text-fg">OTP over WhatsApp</h3>

          <ol className="mt-4 space-y-1">
            {STEPS.map((s, i) => {
              const done = reached(s.stage);
              return (
                <li key={s.stage} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span
                      className={cn(
                        "grid size-6 place-items-center rounded-full text-[11px] font-semibold transition-colors duration-300",
                        done ? "bg-fg text-bg" : "bg-muted text-fg-subtle",
                      )}
                    >
                      {done ? <Check aria-hidden="true" className="size-3.5" strokeWidth={3} /> : i + 1}
                    </span>
                    {i < STEPS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className={cn("my-1 w-px flex-1 transition-colors duration-500", done ? "bg-fg" : "bg-border")}
                      />
                    )}
                  </div>
                  <div className="pb-3">
                    <p className={cn("text-sm font-medium transition-colors", done ? "text-fg" : "text-fg-muted")}>
                      {s.label}
                    </p>
                    <p className="text-xs text-fg-subtle">{s.detail}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
            <button type="button" className={ctaClass("solid", "md")} onClick={run} disabled={stage !== "idle" && stage !== "read"}>
              {stage === "read" ? <RotateCcw aria-hidden="true" /> : <Play aria-hidden="true" />}
              {stage === "read" ? "Send again" : "Simulate sending OTP"}
            </button>
            <p className="text-xs text-fg-subtle">No message is actually sent.</p>
          </div>
          <p role="status" className="sr-only">
            {stage === "idle" ? "" : `Message status: ${stage}`}
          </p>
        </div>

        {/* Phone */}
        <div className="mx-auto w-[248px] rounded-[38px] border border-border-strong bg-black p-2 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)]">
          <div className="overflow-hidden rounded-[30px] bg-[#0b141a]">
            <div className="flex items-center gap-2.5 bg-[#1f2c34] px-3.5 pb-2.5 pt-5">
              <span className="grid size-8 place-items-center rounded-full bg-brand text-[13px] font-bold text-white">
                YB
              </span>
              <div className="min-w-0 leading-tight">
                <p className="flex items-center gap-1 text-[13px] font-semibold text-white">
                  Your Brand
                  <BadgeCheck aria-hidden="true" className="size-3.5 text-[#25d366]" />
                </p>
                <p className="text-[11px] text-white/55">Business account</p>
              </div>
            </div>
            <div className="flex h-[248px] flex-col justify-end gap-2 bg-[radial-gradient(circle_at_30%_20%,rgb(255_255_255/0.04),transparent_60%)] p-3">
              <p className="mx-auto mb-auto mt-1 rounded-lg bg-[#1f2c34] px-2.5 py-1 text-[10px] text-white/60">
                <ShieldCheck aria-hidden="true" className="mr-1 inline size-3" />
                Messages are end-to-end encrypted
              </p>
              {showMessage ? (
                <div className="max-w-[88%] rounded-xl rounded-tl-sm bg-[#1f2c34] px-3 py-2 text-[13px] leading-snug text-white/90 motion-safe:animate-fade-up">
                  <p>
                    <span className="font-semibold">{code}</span> is your verification code. For your security, do not
                    share this code.
                  </p>
                  <p className="mt-1 flex items-center justify-end gap-1 text-[10px] text-white/45">
                    {time}
                    {stage === "sent" && <Check aria-label="Sent" className="size-3.5" />}
                    {stage === "delivered" && <CheckCheck aria-label="Delivered" className="size-3.5" />}
                    {stage === "read" && <CheckCheck aria-label="Read" className="size-3.5 text-[#53bdeb]" />}
                  </p>
                </div>
              ) : (
                <p className="text-center text-[11px] text-white/40">
                  {stage === "calling" ? "Sending…" : "Tap “Simulate sending OTP”"}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
