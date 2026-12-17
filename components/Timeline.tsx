interface Milestone {
  year: string;
  title: string;
  description: string;
}

const milestones: Milestone[] = [
  {
    year: "2020",
    title: "Our beginning",
    description: "Founded with a vision to transform digital solutions in North East India.",
  },
  {
    year: "2021",
    title: "Growth & expansion",
    description: "Expanded our services and team to serve more clients across the region.",
  },
  {
    year: "2022",
    title: "Innovation hub",
    description: "Launched our innovation hub to develop cutting-edge solutions.",
  },
  {
    year: "2023",
    title: "Market leadership",
    description: "Established ourselves as a leading software enterprise in North East India.",
  },
];

/** Horizontal milestone rail on desktop, vertical on mobile. For navy sections. */
export default function Timeline() {
  return (
    <ol className="relative mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-[7px] top-0 w-px bg-gradient-to-b from-brand via-white/20 to-transparent md:bottom-auto md:left-0 md:right-0 md:top-[7px] md:h-px md:w-auto md:bg-gradient-to-r"
      />
      {milestones.map((m) => (
        <li key={m.year} className="relative pl-8 md:pl-0 md:pt-10">
          <span
            aria-hidden="true"
            className="absolute left-0 top-1 size-[15px] rounded-full border-[3px] border-navy-900 bg-brand shadow-[0_0_0_4px_rgb(68_217_117/0.2)] md:top-0"
          />
          <p className="font-display text-3xl font-semibold text-brand-soft">{m.year}</p>
          <h3 className="mt-2 font-display text-lg font-semibold text-white">{m.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{m.description}</p>
        </li>
      ))}
    </ol>
  );
}
