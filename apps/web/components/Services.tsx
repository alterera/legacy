import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "./site/SectionHeader";
import { Icon3D, type Icon3DName } from "./site/Icon3D";
import { services } from "@/lib/site";
import { cn } from "@/lib/utils";

const details: Record<string, { description: string; tags?: string[] }> = {
  "AI Solutions": {
    description:
      "Put AI to work in your business: assistants that answer from your own documents, automations that remove repetitive work, and AI features built into your products.",
  },
  "SaaS Development": {
    description: "Multi-tenant platforms with billing, roles, dashboards and APIs.",
    tags: ["Multi-tenant", "Subscriptions"],
  },
  "Web Development": {
    description: "Fast, responsive websites and web apps with a CMS you control.",
    tags: ["Next.js", "Headless CMS"],
  },
  "App Development": {
    description: "Cross-platform iOS and Android apps with intuitive UX.",
    tags: ["iOS", "Android"],
  },
  "DevOps & Cloud": {
    description: "Automated CI/CD, infrastructure as code and cloud deployments that stay up.",
    tags: ["CI/CD", "AWS · Cloudflare"],
  },
};

const aiCapabilities: { icon: Icon3DName; label: string }[] = [
  { icon: "robot", label: "AI assistants & chatbots" },
  { icon: "gear", label: "Workflow automation" },
  { icon: "magnifier", label: "Search & answers over your documents" },
];

const Services = ({ className }: { className?: string }) => {
  const [ai, ...rest] = services;

  return (
    <section id="services" className={cn("scroll-mt-20 bg-white py-16 md:py-24", className)}>
      <div className="container-page">
        <SectionHeader
          eyebrow="What we do"
          title="From AI to infrastructure, engineered end to end."
          description="One team for strategy, design, development and operations, so nothing gets lost between vendors."
          align="split"
        />

        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {/* Featured: AI Solutions */}
          <Link
            href={ai.href}
            className="group relative isolate flex min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl bg-navy-800 p-7 text-white md:col-span-2 md:p-8 lg:col-span-1 lg:row-span-2"
          >
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-60" />
            <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 size-80 rounded-full bg-brand/35 blur-3xl transition-transform duration-500 group-hover:scale-110" />
            <div aria-hidden="true" className="absolute -bottom-32 -left-20 -z-10 size-72 rounded-full bg-[#64b8fa]/20 blur-3xl" />

            <div className="flex items-start justify-between">
              <Icon3D name={ai.icon} tone="dark" size="xl" />
              <span className="rounded-full border border-brand/40 bg-brand/10 px-3 py-1 text-xs font-semibold text-brand-soft">
                New service
              </span>
            </div>

            <div>
              <h3 className="font-display text-3xl font-semibold md:text-4xl">{ai.title}</h3>
              <p className="mt-3 text-slate-300">{details[ai.title].description}</p>
              <ul className="mt-6 flex flex-col gap-3">
                {aiCapabilities.map(({ icon, label }) => (
                  <li key={label} className="flex items-center gap-3 text-sm text-slate-200">
                    <Icon3D name={icon} tone="dark" size="sm" interactive={false} />
                    {label}
                  </li>
                ))}
              </ul>
              <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-soft group-hover:text-white">
                Explore AI solutions
                <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </div>
          </Link>

          {rest.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group flex flex-col justify-between gap-10 rounded-3xl border border-slate-200 bg-slate-50 p-7 transition-colors duration-200 hover:border-slate-300 hover:bg-white"
            >
              <div className="flex items-start justify-between gap-4">
                <Icon3D name={s.icon} size="lg" />
                <ArrowUpRight
                  className="size-5 text-slate-400 transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-ink"
                  aria-hidden="true"
                />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold text-navy-900">{s.title}</h3>
                <p className="mt-2 text-slate-600">{details[s.title]?.description ?? s.short}</p>
                {details[s.title]?.tags && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {details[s.title].tags!.map((t) => (
                      <li key={t} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
