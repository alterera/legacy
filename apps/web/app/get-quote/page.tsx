"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { AlertTriangle, ArrowLeft, ArrowRight, CalendarClock, Check, Send } from "lucide-react";
import { PageHero, HeroPanel } from "@/components/site/PageHero";
import { Icon3D, type Icon3DName } from "@/components/site/Icon3D";
import { Field, SubmitButton, inputClass, textareaClass } from "@/components/site/Field";
import { Slider } from "@/components/ui/slider";
import { quoteFormSchema } from "@/lib/validations";
import type { QuoteFormData } from "@/types/contact";
import { cn } from "@/lib/utils";

interface QuoteService {
  name: string;
  /** Starting price in INR; null = priced after a scoping call. */
  price: number | null;
  icon: Icon3DName;
  features: string[];
}

const services: QuoteService[] = [
  {
    name: "AI Solutions",
    price: null,
    icon: "robot",
    features: [
      "AI assistants & chatbots",
      "Workflow automation",
      "Search over your documents",
      "Document processing",
      "AI features in your product",
      "Reporting & insights",
    ],
  },
  {
    name: "SaaS Development",
    price: 50000,
    icon: "laptop",
    features: [
      "Dynamic process automation",
      "Cloud architecture & management",
      "Scalable backend development",
      "AI-powered integrations",
      "Advanced security protocols",
      "Cross-platform compatibility",
    ],
  },
  {
    name: "Web Development",
    price: 12000,
    icon: "globe",
    features: [
      "CMS-powered websites",
      "Dynamic content management",
      "Scalable web solutions",
      "SEO-optimised websites",
      "Easy hosting & deployment",
      "Custom UI/UX development",
    ],
  },
  {
    name: "App Development",
    price: 40000,
    icon: "mobile",
    features: [
      "Cross-platform development",
      "Scalable backend solutions",
      "Custom UI/UX development",
      "Google Play & App Store release",
      "Real-time data sync",
      "Secure, fast performance",
    ],
  },
  {
    name: "DevOps Services",
    price: 8999,
    icon: "cloud",
    features: [
      "Cloud software setup",
      "Server optimisation & scaling",
      "CI/CD pipeline automation",
      "Server management",
      "Security & performance tuning",
      "Ongoing maintenance & support",
    ],
  },
];

const timelines: { label: string; category: string; adjustment: number; icon: Icon3DName }[] = [
  { label: "2 weeks", category: "Priority pricing", adjustment: 0.8, icon: "bolt" },
  { label: "1 month", category: "Priority pricing", adjustment: 0.3, icon: "rocket" },
  { label: "2 months", category: "Standard pricing", adjustment: 0, icon: "memo" },
  { label: "3 months", category: "Discounted pricing", adjustment: -0.2, icon: "bank" },
];

const steps = ["Services", "Timeline", "Budget", "Your details"];

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const pct = (n: number) => (n === 0 ? "No change" : `${n > 0 ? "+" : "−"}${Math.abs(n * 100)}%`);

function budgetLabel(b: number) {
  if (b < 100000) return "Small project (₹10K+)";
  if (b < 200000) return "Small project (₹1L+)";
  if (b < 500000) return "Medium project (₹2L+)";
  if (b < 700000) return "Large project (₹5L+)";
  return "Enterprise (₹7L+)";
}

export default function GetQuotePage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [timeline, setTimeline] = useState(2);
  const [budget, setBudget] = useState(100000);
  const [step, setStep] = useState(1);
  const [pending, setPending] = useState(false);
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const chosen = services.filter((s) => selected.includes(s.name));
  const basePrice = chosen.reduce((sum, s) => sum + (s.price ?? 0), 0);
  const hasCustom = chosen.some((s) => s.price === null);
  const adjustment = timelines[timeline].adjustment;
  const estimate = basePrice * (1 + adjustment);

  const form = useForm<QuoteFormData>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: { name: "", email: "", phone: "", message: "" },
  });
  const { errors } = form.formState;

  // Move focus to the new step's heading so keyboard and screen-reader users follow along.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    stepHeading.current?.focus({ preventScroll: true });
    stepHeading.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step]);

  const toggle = (name: string) =>
    setSelected((prev) => (prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name]));

  const next = () => {
    if (step === 1 && selected.length === 0) {
      toast.error("Select at least one service to continue.");
      return;
    }
    setStep((s) => Math.min(s + 1, steps.length));
  };
  const back = () => setStep((s) => Math.max(s - 1, 1));

  const onSubmit = async (data: QuoteFormData) => {
    try {
      setPending(true);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          selectedServices: selected,
          timeline: timelines[timeline].label,
          estimatedBudget: budget,
          formType: "Quote Form",
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      toast.success("Quote request sent. We'll be in touch soon.");
      form.reset();
      setSelected([]);
      setTimeline(2);
      setBudget(100000);
      setStep(1);
    } catch (error) {
      console.error("Error sending quote request:", error);
      toast.error("Couldn't send your request. Please try again or email hello@alterera.net.");
    } finally {
      setPending(false);
    }
  };

  const describedBy = (name: keyof QuoteFormData) =>
    errors[name] ? `quote-${name}-error` : undefined;

  return (
    <main id="main">
      <PageHero
        eyebrow="Get a quote"
        title="Let's build your next project."
        description="Pick your services, timeline and budget to see a ballpark estimate in about two minutes. We'll follow up with a detailed quote."
        actions={
          <a
            href="mailto:hello@alterera.net?subject=Meeting%20request"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10"
          >
            <CalendarClock aria-hidden="true" className="size-4" />
            Prefer to talk? Request a meeting
          </a>
        }
        aside={
          <HeroPanel>
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-soft">
                Quick estimate
              </p>
              <p className="text-sm text-slate-300">
                {selected.length} service{selected.length === 1 ? "" : "s"}
              </p>
            </div>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-300">Base price</dt>
                <dd className="font-medium tabular-nums">{inr(basePrice)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-300">Timeline ({timelines[timeline].label})</dt>
                <dd className="font-medium tabular-nums">{(1 + adjustment).toFixed(1)}×</dd>
              </div>
              <div className="flex items-end justify-between gap-4 border-t border-white/10 pt-4">
                <dt className="font-medium">Estimated total</dt>
                <dd className="font-display text-3xl font-semibold tabular-nums text-brand-soft" aria-live="polite">
                  {inr(estimate)}
                  {hasCustom && <span className="text-base text-slate-300"> + AI</span>}
                </dd>
              </div>
            </dl>
            {hasCustom && (
              <p className="mt-3 text-xs text-slate-400">
                AI Solutions are priced after a short scoping call.
              </p>
            )}
          </HeroPanel>
        }
      />

      <section className="bg-white py-12 md:py-16">
        <div className="container-page">
          {/* Progress */}
          <ol className="grid grid-cols-4 gap-2 md:gap-4" aria-label="Quote steps">
            {steps.map((label, i) => {
              const n = i + 1;
              const done = n < step;
              const current = n === step;
              return (
                <li key={label} aria-current={current ? "step" : undefined} className="flex flex-col gap-2">
                  <span
                    className={cn(
                      "h-1.5 rounded-full transition-colors",
                      done || current ? "bg-brand" : "bg-slate-200"
                    )}
                  />
                  <span
                    className={cn(
                      "flex items-center gap-1.5 text-xs font-medium md:text-sm",
                      current ? "text-navy-900" : done ? "text-brand-ink" : "text-slate-500"
                    )}
                  >
                    {done && <Check aria-hidden="true" className="size-3.5" />}
                    <span className="hidden sm:inline">{n}. </span>
                    {label}
                  </span>
                </li>
              );
            })}
          </ol>

          <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="mt-10 md:mt-14">
            <h2
              ref={stepHeading}
              tabIndex={-1}
              className="scroll-mt-28 font-display text-3xl font-semibold text-navy-900 outline-none md:text-4xl"
            >
              {step === 1 && "Choose your services"}
              {step === 2 && "Choose your timeline"}
              {step === 3 && "What's your budget?"}
              {step === 4 && "Where should we send your quote?"}
            </h2>
            <p className="mt-2 text-slate-600">
              {step === 1 && "Select everything you need. You can pick more than one."}
              {step === 2 && "Faster delivery needs a bigger team, which changes the price."}
              {step === 3 && "A rough range helps us suggest the right scope."}
              {step === 4 && "Add your details and we'll follow up with a detailed quote."}
            </p>

            {/* Step 1: services */}
            {step === 1 && (
              <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3" role="group" aria-label="Services">
                {services.map((s) => {
                  const on = selected.includes(s.name);
                  return (
                    <button
                      key={s.name}
                      type="button"
                      onClick={() => toggle(s.name)}
                      aria-pressed={on}
                      className={cn(
                        "group relative flex flex-col gap-5 rounded-3xl border p-6 text-left transition-colors",
                        on
                          ? "border-navy-800 bg-navy-800 text-white"
                          : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute right-5 top-5 grid size-7 place-items-center rounded-full border-2 transition-colors",
                          on ? "border-brand bg-brand text-navy-950" : "border-slate-300 text-transparent"
                        )}
                      >
                        <Check className="size-4" strokeWidth={3} />
                      </span>
                      <div className="flex items-center gap-4">
                        <Icon3D name={s.icon} size="lg" tone={on ? "dark" : "light"} />
                        <div>
                          <span className="block font-display text-xl font-semibold">{s.name}</span>
                          <span className={cn("text-sm", on ? "text-slate-300" : "text-slate-500")}>
                            {s.price === null ? "Custom quote" : `From ${inr(s.price)}`}
                          </span>
                        </div>
                      </div>
                      <ul className="grid gap-2 text-sm sm:grid-cols-2">
                        {s.features.map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <Check
                              aria-hidden="true"
                              className={cn("mt-0.5 size-4 shrink-0", on ? "text-brand-soft" : "text-brand-ink")}
                            />
                            <span className={on ? "text-slate-200" : "text-slate-600"}>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Step 2: timeline */}
            {step === 2 && (
              <>
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" role="radiogroup" aria-label="Timeline">
                  {timelines.map((t, i) => {
                    const on = timeline === i;
                    return (
                      <button
                        key={t.label}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => setTimeline(i)}
                        className={cn(
                          "group flex flex-col gap-5 rounded-3xl border p-6 text-left transition-colors",
                          on
                            ? "border-navy-800 bg-navy-800 text-white"
                            : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                        )}
                      >
                        <Icon3D name={t.icon} size="md" tone={on ? "dark" : "light"} />
                        <div>
                          <span className="block font-display text-2xl font-semibold">{t.label}</span>
                          <span className={cn("text-sm", on ? "text-slate-300" : "text-slate-500")}>
                            {t.category}
                          </span>
                        </div>
                        <span
                          className={cn(
                            "w-fit rounded-full px-3 py-1 text-xs font-semibold",
                            on ? "bg-brand text-navy-950" : "bg-slate-100 text-slate-700"
                          )}
                        >
                          {pct(t.adjustment)}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-50 p-5">
                  <p className="text-slate-600">
                    Selected: <span className="font-semibold text-navy-900">{timelines[timeline].label}</span>
                  </p>
                  <p className="text-right">
                    <span className="block font-display text-2xl font-semibold tabular-nums text-navy-900">
                      {inr(estimate)}
                    </span>
                    <span className="text-xs text-slate-500">Updated total</span>
                  </p>
                </div>
              </>
            )}

            {/* Step 3: budget */}
            {step === 3 && (
              <div className="mx-auto mt-8 max-w-3xl">
                <div className="rounded-3xl border border-slate-200 p-6 md:p-8">
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="font-medium text-navy-900">Your budget</p>
                      <p className="text-sm text-slate-500">{budgetLabel(budget)}</p>
                    </div>
                    <p className="font-display text-4xl font-semibold tabular-nums text-navy-900">
                      {inr(budget)}
                    </p>
                  </div>
                  <Slider
                    min={10000}
                    max={1000000}
                    step={10000}
                    value={[budget]}
                    onValueChange={(v) => setBudget(v[0])}
                    thumbLabel="Budget"
                    valueText={inr(budget)}
                    className="mt-8"
                  />
                  <div className="mt-3 flex justify-between text-xs text-slate-500">
                    <span>₹10K</span>
                    <span>₹5L</span>
                    <span>₹10L</span>
                  </div>
                </div>

                {basePrice > 0 && budget < estimate && (
                  <div role="status" className="mt-4 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-900">
                    <AlertTriangle aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
                    <div>
                      <p className="font-semibold">Budget is below the estimate</p>
                      <p className="mt-1 text-sm">
                        Your selected services come to about {inr(estimate)}. Consider a longer
                        timeline or a smaller first release; we can help you plan one.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 4: details */}
            {step === 4 && (
              <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                <div className="grid gap-5 md:grid-cols-2">
                  <Field id="quote-name" label="Name" error={errors.name?.message}>
                    <input
                      id="quote-name"
                      autoComplete="name"
                      className={inputClass}
                      aria-invalid={!!errors.name}
                      aria-describedby={describedBy("name")}
                      {...form.register("name")}
                    />
                  </Field>
                  <Field id="quote-email" label="Email" error={errors.email?.message}>
                    <input
                      id="quote-email"
                      type="email"
                      autoComplete="email"
                      className={inputClass}
                      aria-invalid={!!errors.email}
                      aria-describedby={describedBy("email")}
                      {...form.register("email")}
                    />
                  </Field>
                  <Field id="quote-phone" label="Phone" error={errors.phone?.message} className="md:col-span-2">
                    <input
                      id="quote-phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      className={inputClass}
                      aria-invalid={!!errors.phone}
                      aria-describedby={describedBy("phone")}
                      {...form.register("phone")}
                    />
                  </Field>
                  <Field id="quote-message" label="About your project" error={errors.message?.message} className="md:col-span-2">
                    <textarea
                      id="quote-message"
                      rows={5}
                      placeholder="Goals, users, must-have features, links to anything similar"
                      className={textareaClass}
                      aria-invalid={!!errors.message}
                      aria-describedby={describedBy("message")}
                      {...form.register("message")}
                    />
                  </Field>
                </div>

                <aside className="h-fit rounded-3xl bg-navy-800 p-6 text-white md:p-8">
                  <h3 className="font-display text-xl font-semibold">Your summary</h3>
                  <dl className="mt-5 space-y-4 text-sm">
                    <div>
                      <dt className="text-slate-400">Services</dt>
                      <dd className="mt-2 flex flex-wrap gap-2">
                        {selected.map((s) => (
                          <span key={s} className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium">
                            {s}
                          </span>
                        ))}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-400">Timeline</dt>
                      <dd className="font-medium">{timelines[timeline].label}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-400">Budget</dt>
                      <dd className="font-medium tabular-nums">{inr(budget)}</dd>
                    </div>
                    <div className="flex items-end justify-between gap-4 border-t border-white/10 pt-4">
                      <dt className="font-medium">Estimated total</dt>
                      <dd className="font-display text-2xl font-semibold tabular-nums text-brand-soft">
                        {inr(estimate)}
                        {hasCustom && <span className="text-sm text-slate-300"> + AI</span>}
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-4 text-xs text-slate-400">
                    A ballpark only. Your final quote depends on scope.
                  </p>
                </aside>
              </div>
            )}

            {/* Navigation */}
            <div className="mt-10 flex items-center justify-between gap-4 border-t border-slate-200 pt-6">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={back}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-slate-300 px-6 font-semibold text-navy-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
                >
                  <ArrowLeft aria-hidden="true" className="size-4" />
                  Back
                </button>
              ) : (
                <span />
              )}
              {step < steps.length ? (
                <button
                  key="continue"
                  type="button"
                  onClick={next}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-navy-800 px-7 font-semibold text-white transition-colors hover:bg-navy-700"
                >
                  Continue
                  <ArrowRight aria-hidden="true" className="size-4" />
                </button>
              ) : (
                <SubmitButton key="submit" pending={pending} className="w-auto px-8">
                  Send quote request
                  <Send aria-hidden="true" className="size-4" />
                </SubmitButton>
              )}
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
