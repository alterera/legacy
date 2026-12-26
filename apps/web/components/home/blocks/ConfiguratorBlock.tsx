"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  Globe,
  Layers,
  MessageCircle,
  Pencil,
  Send,
  ShoppingBag,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { ctaClass } from "@/components/site/CtaLink";
import type { ProjectType } from "@/lib/assistant/types";
import { cn } from "@/lib/utils";
import { LeadForm } from "./LeadForm";
import { whatsappLink } from "./ContactBlock";

type Platform = "web" | "android" | "ios";

const TYPES: Array<{ id: ProjectType; label: string; icon: LucideIcon }> = [
  { id: "website", label: "Website", icon: Globe },
  { id: "app", label: "Mobile app", icon: Smartphone },
  { id: "saas", label: "SaaS platform", icon: Layers },
  { id: "commerce", label: "E-commerce / delivery", icon: ShoppingBag },
  { id: "ai", label: "AI solution", icon: Bot },
  { id: "custom", label: "Custom software", icon: Wrench },
];

const FEATURES = [
  { id: "accounts", label: "User accounts & login" },
  { id: "payments", label: "Online payments" },
  { id: "admin", label: "Admin dashboard" },
  { id: "alerts", label: "WhatsApp / SMS / email alerts" },
  { id: "vendors", label: "Multi-vendor / stores" },
  { id: "tracking", label: "Live order & delivery tracking" },
  { id: "booking", label: "Bookings & scheduling" },
  { id: "ai", label: "AI assistant or automation" },
  { id: "analytics", label: "Reports & analytics" },
  { id: "integrations", label: "Integrations with your tools" },
] as const;
type FeatureId = (typeof FEATURES)[number]["id"];

const DEFAULT_FEATURES: Record<ProjectType, FeatureId[]> = {
  website: ["admin", "analytics"],
  app: ["accounts", "alerts"],
  saas: ["accounts", "payments", "admin", "analytics"],
  commerce: ["accounts", "payments", "admin", "alerts", "vendors", "tracking"],
  ai: ["ai", "integrations"],
  custom: ["accounts", "admin"],
};

const DEFAULT_PLATFORMS: Record<ProjectType, Platform[]> = {
  website: ["web"],
  app: ["android", "ios"],
  saas: ["web"],
  commerce: ["web", "android", "ios"],
  ai: ["web"],
  custom: ["web"],
};

const PLATFORMS: Array<{ id: Platform; label: string }> = [
  { id: "web", label: "Web" },
  { id: "android", label: "Android" },
  { id: "ios", label: "iOS" },
];

const TIMELINES = ["As soon as possible", "1–3 months", "3–6 months", "Flexible"];

/** Turn choices into the parts of the system, so the visitor sees their product take shape. */
function modulesFor(type: ProjectType, features: Set<FeatureId>, platforms: Set<Platform>) {
  const mobile = platforms.has("android") || platforms.has("ios");
  const os = [platforms.has("android") && "Android", platforms.has("ios") && "iOS"].filter(Boolean).join(" & ");
  const modules: string[] = [];
  if (platforms.has("web")) modules.push(type === "website" ? "Website" : type === "commerce" ? "Customer web store" : "Web app");
  if (mobile) modules.push(type === "commerce" ? `Customer app (${os})` : `Mobile app (${os})`);
  if (features.has("vendors")) modules.push("Store / vendor dashboard");
  if (features.has("tracking")) modules.push("Delivery partner app");
  if (features.has("admin")) modules.push("Admin dashboard");
  if (features.has("ai") || type === "ai") modules.push("AI layer on your data");
  if (features.has("alerts")) modules.push("Messaging: WhatsApp, SMS, email");
  if (features.has("payments")) modules.push("Payments");
  if (type !== "website" || features.size > 2) modules.push("Backend & APIs");
  modules.push("Cloud hosting & monitoring");
  return modules;
}

function Toggle({
  pressed,
  onClick,
  children,
  icon: Icon,
}: {
  pressed: boolean;
  onClick: () => void;
  children: React.ReactNode;
  icon?: LucideIcon;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "flex min-h-11 cursor-pointer items-center gap-2.5 rounded-2xl border px-3.5 py-2 text-left text-sm transition-[background-color,border-color,color,transform] duration-200 ease-spring active:scale-[0.98]",
        pressed
          ? "border-fg bg-surface text-fg shadow-[0_0_0_1px_var(--fg)]"
          : "border-border bg-surface text-fg-muted hover:border-border-strong hover:text-fg",
      )}
    >
      {Icon && <Icon aria-hidden="true" className={cn("size-4 shrink-0", pressed ? "text-fg" : "opacity-70")} />}
      <span className="flex-1">{children}</span>
      <span
        aria-hidden="true"
        className={cn(
          "grid size-5 shrink-0 place-items-center rounded-full transition-all duration-200",
          pressed ? "scale-100 bg-fg text-bg" : "scale-75 bg-muted text-transparent",
        )}
      >
        <Check className="size-3" strokeWidth={3} />
      </span>
    </button>
  );
}

export function ConfiguratorBlock({ preset }: { preset?: ProjectType }) {
  const [step, setStep] = useState(preset ? 1 : 0);
  const [type, setType] = useState<ProjectType | undefined>(preset);
  const [features, setFeatures] = useState<Set<FeatureId>>(new Set(preset ? DEFAULT_FEATURES[preset] : []));
  const [platforms, setPlatforms] = useState<Set<Platform>>(new Set(preset ? DEFAULT_PLATFORMS[preset] : []));
  const [timeline, setTimeline] = useState<string>();
  const [sending, setSending] = useState(false);

  const typeLabel = TYPES.find((t) => t.id === type)?.label ?? "Project";
  const modules = useMemo(() => (type ? modulesFor(type, features, platforms) : []), [type, features, platforms]);
  const featureLabels = FEATURES.filter((f) => features.has(f.id)).map((f) => f.label);
  const platformLabels = PLATFORMS.filter((p) => platforms.has(p.id)).map((p) => p.label);

  const brief = [
    `Project brief from alterera.net`,
    `Type: ${typeLabel}`,
    platformLabels.length ? `Platforms: ${platformLabels.join(", ")}` : null,
    featureLabels.length ? `Features: ${featureLabels.join(", ")}` : null,
    `Parts: ${modules.join(", ")}`,
    timeline ? `Timeline: ${timeline}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const toggle = <T,>(set: Set<T>, value: T) => {
    const next = new Set(set);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    return next;
  };

  const pickType = (id: ProjectType) => {
    setType(id);
    setFeatures(new Set(DEFAULT_FEATURES[id]));
    setPlatforms(new Set(DEFAULT_PLATFORMS[id]));
    setStep(1);
  };

  const titles = ["What are you building?", "What should it do?", "Where and when?", "Your project brief"];

  return (
    <section aria-label="Project planner" className="card p-4 sm:p-5">
      <header className="flex items-center justify-between gap-3">
        <div>
          <p className="label-mono text-fg-subtle">
            {step < 3 ? `Step ${step + 1} of 3` : `${typeLabel} · ${modules.length} parts`}
          </p>
          <h3 className="mt-1 text-lg font-semibold tracking-tight text-fg">{titles[step]}</h3>
        </div>
        {step < 3 && (
          <div aria-hidden="true" className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-500 ease-out-expo",
                  i <= step ? "w-6 bg-fg" : "w-1.5 bg-border-strong",
                )}
              />
            ))}
          </div>
        )}
      </header>

      <div key={step} className="mt-4 motion-safe:animate-fade-up">
        {step === 0 && (
          <div className="grid grid-cols-1 gap-2 min-[400px]:grid-cols-2 sm:grid-cols-3">
            {TYPES.map((t) => (
              <Toggle key={t.id} icon={t.icon} pressed={type === t.id} onClick={() => pickType(t.id)}>
                {t.label}
              </Toggle>
            ))}
          </div>
        )}

        {step === 1 && (
          <div className="grid gap-2 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <Toggle key={f.id} pressed={features.has(f.id)} onClick={() => setFeatures((s) => toggle(s, f.id))}>
                {f.label}
              </Toggle>
            ))}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <fieldset>
              <legend className="mb-2 text-[13px] font-medium text-fg">Platforms</legend>
              <div className="grid grid-cols-3 gap-2">
                {PLATFORMS.map((p) => (
                  <Toggle key={p.id} pressed={platforms.has(p.id)} onClick={() => setPlatforms((s) => toggle(s, p.id))}>
                    {p.label}
                  </Toggle>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-2 text-[13px] font-medium text-fg">Timeline</legend>
              <div className="grid grid-cols-2 gap-2">
                {TIMELINES.map((t) => (
                  <Toggle key={t} pressed={timeline === t} onClick={() => setTimeline(t)}>
                    {t}
                  </Toggle>
                ))}
              </div>
            </fieldset>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <ul aria-label="Parts of your system" className="flex flex-wrap gap-2">
              {modules.map((m, i) => (
                <li
                  key={m}
                  className="rounded-full border border-border bg-muted px-3 py-1.5 text-[13px] font-medium text-fg motion-safe:animate-fade-up"
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  {m}
                </li>
              ))}
            </ul>
            <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
              {platformLabels.length > 0 && (
                <>
                  <dt className="text-fg-subtle">Platforms</dt>
                  <dd className="text-fg">{platformLabels.join(", ")}</dd>
                </>
              )}
              {featureLabels.length > 0 && (
                <>
                  <dt className="text-fg-subtle">Features</dt>
                  <dd className="text-fg">{featureLabels.join(", ")}</dd>
                </>
              )}
              {timeline && (
                <>
                  <dt className="text-fg-subtle">Timeline</dt>
                  <dd className="text-fg">{timeline}</dd>
                </>
              )}
            </dl>
            <p className="text-[13px] leading-relaxed text-fg-muted">
              Every project is quoted on its scope. Send this brief and the team will come back with a timeline and price
              for exactly this.
            </p>
            {sending ? (
              <LeadForm
                formType="Homepage chat: project brief"
                defaultMessage={brief}
                selectedServices={[typeLabel]}
                timeline={timeline}
                projectCategory={typeLabel}
                submitLabel="Send brief"
              />
            ) : (
              <div className="flex flex-wrap gap-2">
                <button type="button" className={ctaClass("primary", "md")} onClick={() => setSending(true)}>
                  <Send aria-hidden="true" />
                  Send brief to Alterera
                </button>
                <a href={whatsappLink(brief)} target="_blank" rel="noopener noreferrer" className={ctaClass("outline", "md")}>
                  <MessageCircle aria-hidden="true" />
                  Continue on WhatsApp
                </a>
              </div>
            )}
          </div>
        )}
      </div>

      {step > 0 && (
        <footer className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-3">
          <button type="button" className={ctaClass("ghost", "sm")} onClick={() => setStep(step === 3 ? 1 : step - 1)}>
            {step === 3 ? <Pencil aria-hidden="true" /> : <ArrowLeft aria-hidden="true" />}
            {step === 3 ? "Edit" : "Back"}
          </button>
          {step < 3 && (
            <button
              type="button"
              className={ctaClass("solid", "sm")}
              onClick={() => setStep(step + 1)}
              disabled={step === 2 && platforms.size === 0}
            >
              {step === 2 ? "See my brief" : "Next"}
              <ArrowRight aria-hidden="true" />
            </button>
          )}
        </footer>
      )}
    </section>
  );
}
