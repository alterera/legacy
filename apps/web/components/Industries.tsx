import { Check } from "lucide-react";
import { Icon3D, type Icon3DName } from "./site/Icon3D";
import { SectionHeader } from "./site/SectionHeader";
import { LazyVideo } from "./LazyVideo";
import { media } from "@/lib/media";

const industries: { name: string; note: string; icon: Icon3DName }[] = [
  { name: "Technology", note: "SaaS & startups", icon: "computer" },
  { name: "Education", note: "Schools & ERPs", icon: "graduation-cap" },
  { name: "Transportation", note: "Rentals & fleets", icon: "truck" },
  { name: "Healthcare", note: "Clinics & care", icon: "stethoscope" },
  { name: "Finance", note: "Fintech & payments", icon: "bank" },
];

const reasons = [
  "A human-centered approach that puts your needs first",
  "Fast delivery without cutting corners on quality",
  "Complex problems turned into simple, streamlined solutions",
  "Support at every step of your digital journey",
];

const Industries = () => {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 py-16 text-white md:py-24">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-50" />
      <div className="container-page grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <SectionHeader
            tone="dark"
            eyebrow="Why Alterera"
            title="A partner that knows your industry."
            description="Industry experience, practical solutions and a customer-first approach to help your business compete and grow."
          />

          <ul className="mt-10 flex flex-col gap-4">
            {reasons.map((r) => (
              <li key={r} className="flex items-start gap-3 text-slate-200">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand text-navy-950">
                  <Check className="size-3.5" aria-hidden="true" />
                </span>
                {r}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <div className="relative hidden aspect-[16/9] overflow-hidden rounded-3xl border border-white/10 md:block">
            <LazyVideo src={media.industries.src} poster={media.industries.poster} mobileFallback />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-900/70 to-transparent" />
          </div>

          <h3 className="mt-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">
            Industries we serve
          </h3>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {industries.map(({ name, note, icon }) => (
              <li
                key={name}
                className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
              >
                <Icon3D name={icon} tone="dark" size="md" interactive={false} />
                <span>
                  <span className="block font-semibold">{name}</span>
                  <span className="block text-sm text-slate-400">{note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Industries;
