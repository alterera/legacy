import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { stats } from "@/lib/site";

/** Key numbers, counting up on scroll. Shared by the homepage and inner pages. */
export default function Statics() {
  return (
    <section aria-label="Alterera in numbers" className="border-y border-border">
      {/* 1px gaps over a border-coloured background draw the hairline grid */}
      <Reveal as="div" stagger className="container-page grid grid-cols-2 gap-px bg-border !px-0 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col gap-2 bg-bg px-6 py-10 md:px-10 md:py-14">
            <p className="text-5xl font-semibold tracking-tighter text-fg tabular-nums md:text-6xl">
              <CountUp value={s.value} />
              <span className="text-brand">{s.suffix}</span>
            </p>
            <p className="text-sm text-fg-muted">{s.label}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
