import { NumberTicker } from "./magicui/number-ticker";

const stats = [
  { value: 12, suffix: "+", label: "SaaS platforms launched" },
  { value: 8, suffix: "+", label: "Enterprise systems delivered" },
  { value: 32, suffix: "+", label: "Websites and web apps built" },
  { value: 5, suffix: "", label: "Industries served" },
];

/** Key numbers. Shared by the homepage and inner pages. */
const Statics = () => {
  return (
    <section id="stats" aria-label="Alterera in numbers" className="bg-white py-14 md:py-20">
      <div className="container-page">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-2 bg-white p-6 md:p-8">
              <dt className="order-2 text-sm text-slate-600">{s.label}</dt>
              <dd className="order-1 font-display text-4xl font-semibold text-navy-900 md:text-6xl">
                <NumberTicker value={s.value} aria-hidden="true" />
                <span aria-hidden="true">{s.suffix}</span>
                <span className="sr-only">
                  {s.value}
                  {s.suffix}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Statics;
