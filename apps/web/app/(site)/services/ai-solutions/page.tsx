import type { Metadata } from "next";
import { Bot, ChartLine, FileText, Puzzle, Search, ShieldCheck, Workflow, type LucideIcon } from "lucide-react";
import Collab from "@/components/Collab";
import { CtaLink } from "@/components/site/CtaLink";
import { SectionHeader } from "@/components/site/SectionHeader";
import { PageHero, HeroPanel, PanelLabel } from "@/components/site/PageHero";
import { IconTile } from "@/components/site/IconTile";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "AI Solutions | Alterera Networks",
  description:
    "AI assistants, workflow automation, document intelligence and AI features for your products, designed, built and run by Alterera Networks.",
  alternates: { canonical: "https://alterera.net/services/ai-solutions" },
  openGraph: {
    title: "AI Solutions | Alterera Networks",
    description: "AI assistants, workflow automation, document intelligence and AI features for your products.",
    url: "https://alterera.net/services/ai-solutions",
    siteName: "Alterera Networks",
    type: "website",
  },
};

const offerings: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Bot,
    title: "AI assistants & chatbots",
    text: "Customer and staff assistants on your website, WhatsApp or internal tools, answering from your own content.",
  },
  {
    icon: Search,
    title: "Knowledge search",
    text: "Ask questions across policies, manuals and records and get answers with links to the source.",
  },
  {
    icon: Workflow,
    title: "Workflow automation",
    text: "Hand repetitive steps such as data entry, triage, follow-ups and reports to AI, with people approving what matters.",
  },
  {
    icon: FileText,
    title: "Document processing",
    text: "Read invoices, forms and IDs, extract the fields you need and send them straight into your systems.",
  },
  {
    icon: Puzzle,
    title: "AI features in your product",
    text: "Add summaries, smart search, recommendations or copilots to your SaaS or app.",
  },
  {
    icon: ChartLine,
    title: "Insights & forecasting",
    text: "Turn your business data into dashboards, forecasts and plain-language reports.",
  },
];

const principles = [
  { title: "Your data stays yours", text: "We use providers that don't train on your data, and keep sensitive data in your own cloud where needed." },
  { title: "Measured, not magic", text: "Every AI feature is tested on your real examples, with accuracy tracked before and after launch." },
  { title: "People stay in control", text: "Clear review steps for actions that matter, plus logs of what the AI did and why." },
];

/** A tiny scripted exchange, to show the kind of assistant we build. */
const demo = [
  { from: "user", text: "What's our refund window for annual plans?" },
  { from: "ai", text: "30 days from purchase, pro-rated after that.", source: "Refund policy, §2" },
] as const;

export default function AiSolutionsPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="AI Solutions"
        title="AI that does real work for your business."
        description="We find the tasks where AI saves real time, then design, build and run the solution, connected to the tools you already use."
        actions={
          <>
            <CtaLink href="/get-quote" variant="primary" arrow>
              Discuss your AI project
            </CtaLink>
            <CtaLink href="/case-studies" variant="outline">
              See our work
            </CtaLink>
          </>
        }
        aside={
          <HeroPanel className="flex flex-col gap-4">
            <PanelLabel>Example: knowledge assistant</PanelLabel>
            <div className="flex flex-col gap-3 text-sm">
              {demo.map((m) =>
                m.from === "user" ? (
                  <p key={m.text} className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-muted px-4 py-2.5 text-fg">
                    {m.text}
                  </p>
                ) : (
                  <div key={m.text} className="flex max-w-[90%] gap-2.5">
                    <span aria-hidden="true" className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand text-brand-fg">
                      <Bot className="size-3.5" />
                    </span>
                    <div>
                      <p className="text-fg">{m.text}</p>
                      <p className="mt-1.5 inline-flex rounded-md border border-border px-2 py-0.5 font-mono text-[11px] text-fg-subtle">
                        {m.source}
                      </p>
                    </div>
                  </div>
                ),
              )}
            </div>
          </HeroPanel>
        }
      />

      <section className="section-y">
        <div className="container-page">
          <SectionHeader
            eyebrow="What we build"
            title="Practical AI, matched to your problem."
            description="We start from the problem, not the model. Here is where AI is delivering value for businesses today."
            align="split"
          />
          <Reveal as="ul" stagger className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {offerings.map((o) => (
              <li key={o.title} className="card group flex flex-col gap-8 p-7 transition-colors hover:bg-surface-hover">
                <IconTile icon={o.icon} />
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-fg">{o.title}</h2>
                  <p className="mt-2 leading-relaxed text-fg-muted">{o.text}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section-y border-t border-border bg-bg-subtle">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <IconTile icon={ShieldCheck} />
            <SectionHeader eyebrow="Responsible by design" title="Safe, private and measurable." />
          </div>
          <Reveal as="ul" stagger className="card flex flex-col divide-y divide-border">
            {principles.map((p, i) => (
              <li key={p.title} className="flex gap-6 p-6 md:p-8">
                <span className="font-mono text-sm text-fg-subtle">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-fg">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-fg-muted">{p.text}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <Collab />
    </main>
  );
}
