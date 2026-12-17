import type { Metadata } from "next";
import Collab from "@/components/Collab";
import { CtaLink } from "@/components/site/CtaLink";
import { Eyebrow, SectionHeader } from "@/components/site/SectionHeader";
import { Icon3D, type Icon3DName } from "@/components/site/Icon3D";

export const metadata: Metadata = {
  title: "AI Solutions | Alterera Networks",
  description:
    "AI assistants, workflow automation, document intelligence and AI features for your products, designed, built and run by Alterera Networks.",
  alternates: { canonical: "https://alterera.net/services/ai-solutions" },
  openGraph: {
    title: "AI Solutions | Alterera Networks",
    description:
      "AI assistants, workflow automation, document intelligence and AI features for your products.",
    url: "https://alterera.net/services/ai-solutions",
    siteName: "Alterera Networks",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Alterera Networks" }],
    type: "website",
  },
};

const offerings: { icon: Icon3DName; title: string; text: string }[] = [
  {
    icon: "robot",
    title: "AI assistants & chatbots",
    text: "Customer and staff assistants on your website, WhatsApp or internal tools, answering from your own content.",
  },
  {
    icon: "magnifier",
    title: "Knowledge search",
    text: "Ask questions across policies, manuals and records and get answers with links to the source.",
  },
  {
    icon: "gear",
    title: "Workflow automation",
    text: "Hand repetitive steps such as data entry, triage, follow-ups and reports to AI, with people approving what matters.",
  },
  {
    icon: "document",
    title: "Document processing",
    text: "Read invoices, forms and IDs, extract the fields you need and send them straight into your systems.",
  },
  {
    icon: "puzzle",
    title: "AI features in your product",
    text: "Add summaries, smart search, recommendations or copilots to your SaaS or app.",
  },
  {
    icon: "chart",
    title: "Insights & forecasting",
    text: "Turn your business data into dashboards, forecasts and plain-language reports.",
  },
];

const principles = [
  { title: "Your data stays yours", text: "We use providers that don't train on your data, and keep sensitive data in your own cloud where needed." },
  { title: "Measured, not magic", text: "Every AI feature is tested on your real examples, with accuracy tracked before and after launch." },
  { title: "People stay in control", text: "Clear review steps for actions that matter, plus logs of what the AI did and why." },
];

export default function AiSolutionsPage() {
  return (
    <main id="main">
      <section className="relative isolate overflow-hidden bg-navy-800 text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div aria-hidden="true" className="absolute -top-40 left-1/2 -z-10 h-[460px] w-[860px] -translate-x-1/2 rounded-full bg-brand/30 blur-[120px]" />
        <div className="container-page grid gap-10 pb-14 pt-28 md:pb-20 md:pt-32 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div className="flex flex-col items-start gap-6">
            <Eyebrow tone="dark">AI Solutions</Eyebrow>
            <h1 className="font-display text-4xl font-semibold leading-[1.05] md:text-6xl">
              AI that does real work for your business.
            </h1>
            <p className="max-w-xl text-base text-slate-300 md:text-lg">
              We find the tasks where AI saves real time, then design, build and run
              the solution, connected to the tools you already use.
            </p>
            <div className="flex flex-wrap gap-3">
              <CtaLink href="/get-quote">Discuss your AI project</CtaLink>
              <CtaLink href="/case-studies" variant="ghost-dark" arrow={false}>
                See our work
              </CtaLink>
            </div>
          </div>
          <div className="hidden justify-center lg:flex">
            <div className="relative grid size-72 place-items-center">
              <span aria-hidden="true" className="absolute inset-0 rounded-full border border-white/10" />
              <span aria-hidden="true" className="absolute inset-8 rounded-full border border-white/10" />
              <span aria-hidden="true" className="absolute inset-16 rounded-full border border-brand/30" />
              <span aria-hidden="true" className="absolute right-6 top-10 size-3 rounded-full bg-brand shadow-[0_0_20px_4px_rgb(68_217_117/0.6)]" />
              <span aria-hidden="true" className="absolute bottom-12 left-4 size-2 rounded-full bg-[#64b8fa]" />
              <Icon3D name="robot" tone="none" size="xl" interactive={false} priority className="size-36" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="container-page">
          <SectionHeader
            eyebrow="What we build"
            title="Practical AI, matched to your problem."
            description="We start from the problem, not the model. Here is where AI is delivering value for businesses today."
            align="split"
          />
          <ul className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
            {offerings.map((o) => (
              <li key={o.title} className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-slate-50 p-7">
                <Icon3D name={o.icon} size="lg" interactive={false} />
                <div>
                  <h2 className="font-display text-xl font-semibold text-navy-900">{o.title}</h2>
                  <p className="mt-2 text-slate-600">{o.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-slate-50 py-16 md:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <Icon3D name="lock" size="lg" interactive={false} />
            <SectionHeader
              eyebrow="Responsible by design"
              title="Safe, private and measurable."
            />
          </div>
          <ul className="flex flex-col divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white">
            {principles.map((p) => (
              <li key={p.title} className="p-6 md:p-8">
                <h3 className="font-display text-xl font-semibold text-navy-900">{p.title}</h3>
                <p className="mt-2 text-slate-600">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Collab />
    </main>
  );
}
