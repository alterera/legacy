import Link from "next/link";
import { Clock3, Rocket, Sparkles } from "lucide-react";
import { CtaLink } from "./site/CtaLink";
import { NumberTicker } from "./magicui/number-ticker";
import { services, yearsInBusiness } from "@/lib/site";

const stack = ["Next.js", "React", "Node.js", "Flutter", "PostgreSQL", "AWS", "Cloudflare", "Docker"];

const Hero = () => {
  const years = yearsInBusiness();

  return (
    <section className="relative isolate overflow-hidden bg-navy-800 text-white">
      {/* Backdrop: grid + soft brand glow */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div aria-hidden="true" className="absolute -top-40 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-brand/30 blur-[120px]" />

      <div className="container-page grid gap-10 pb-12 pt-28 md:pb-14 md:pt-32 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-14">
        {/* Copy */}
        <div className="flex flex-col items-start gap-6 motion-safe:animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 backdrop-blur">
            <Sparkles className="size-3.5 text-brand-soft" aria-hidden="true" />
            Software enterprise · Guwahati, India
          </p>

          <h1 className="font-display text-[2.4rem] font-semibold leading-[1.05] sm:text-5xl lg:text-[3.6rem]">
            Software that moves your business{" "}
            <span className="bg-gradient-to-r from-emerald-200 via-[#44d975] to-teal-300 bg-clip-text text-transparent">
              forward.
            </span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-slate-300 md:text-lg">
            We design, build and run SaaS platforms, web and mobile apps for
            growing businesses, from first prototype to production at scale.
          </p>

          <div className="flex flex-wrap gap-3">
            <CtaLink href="/get-quote">Start a project</CtaLink>
            <CtaLink href="/case-studies" variant="ghost-dark" arrow={false}>
              See our work
            </CtaLink>
          </div>

          <ul className="mt-1 flex w-full max-w-xl flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
            {services.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="inline-flex items-center gap-2 hover:text-white">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-soft" />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Bento of proof points */}
        <div className="grid grid-cols-2 gap-3 motion-safe:animate-fade-up motion-safe:[animation-delay:120ms] sm:gap-4">
          <div className="col-span-2 rounded-3xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-md">
            <p className="text-sm text-slate-300">Projects delivered</p>
            <p className="mt-1 font-display text-4xl font-semibold md:text-5xl">
              <NumberTicker value={50} className="text-white" />+
            </p>
            <p className="mt-2 text-sm text-slate-400">
              SaaS platforms, enterprise software and websites
            </p>
          </div>

          <div className="rounded-3xl bg-white p-5 text-navy-900">
            <p className="font-display text-3xl font-semibold md:text-4xl">
              <NumberTicker value={years} />+
            </p>
            <p className="mt-2 text-sm text-slate-600">Years building for clients</p>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-3xl bg-brand p-5 text-navy-950">
            <Clock3 className="size-6" aria-hidden="true" />
            <div>
              <p className="font-semibold">12-hour support</p>
              <p className="mt-1 text-sm text-navy-800">Response time for clients</p>
            </div>
          </div>

          <div className="col-span-2 flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-md">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/10">
              <Rocket className="size-5 text-brand-soft" aria-hidden="true" />
            </span>
            <p className="text-sm text-slate-300">
              <span className="font-semibold text-white">Ship fast, smile last.</span>{" "}
              Short release cycles, so you always see real progress.
            </p>
          </div>
        </div>
      </div>

      {/* Tech stack strip */}
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-4 md:flex-row md:items-center md:gap-10">
          <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            Our stack
          </p>
          <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <ul className="flex w-max gap-10 motion-safe:animate-marquee" aria-label="Technologies we use">
              {[...stack, ...stack].map((t, i) => (
                <li
                  key={i}
                  aria-hidden={i >= stack.length ? "true" : undefined}
                  className="whitespace-nowrap font-display text-lg font-medium text-slate-300"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
