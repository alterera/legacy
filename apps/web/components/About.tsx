import Image from "next/image";
import { SectionHeader } from "./site/SectionHeader";
import { CtaLink } from "./site/CtaLink";
import { mediaUrl } from "@/lib/media";

const steps = [
  {
    title: "Discover",
    text: "We learn your business, users and goals, then agree on scope, budget and timeline.",
  },
  {
    title: "Design",
    text: "Wireframes and interactive prototypes you can click through before any code is written.",
  },
  {
    title: "Build",
    text: "Short release cycles with regular demos, so you always see real progress.",
  },
  {
    title: "Launch & support",
    text: "We deploy, monitor and keep improving your product after it goes live.",
  },
];

const About = () => {
  return (
    <section className="bg-slate-50 py-20 md:py-28">
      <div className="container-page grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-8">
          <SectionHeader
            eyebrow="About Alterera"
            title="Your vision, our mission."
            description="We are a team of engineers and designers who put your needs first. We pair technical depth with empathy, turning hard problems into products people enjoy using."
          />
          <div>
            <CtaLink href="/about" variant="navy">
              More about us
            </CtaLink>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image
              src={mediaUrl("/assets/about/we.webp")}
              alt="The Alterera team at work"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <h3 className="font-display text-2xl font-semibold text-navy-900">How we work</h3>
          <ol className="mt-8 flex flex-col">
            {steps.map((s, i) => (
              <li key={s.title} className="relative flex gap-6 pb-10 last:pb-0">
                {i < steps.length - 1 && (
                  <span aria-hidden="true" className="absolute left-5 top-12 h-[calc(100%-3rem)] w-px bg-slate-300" />
                )}
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-navy-800 font-display text-sm font-semibold text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="pt-1.5">
                  <h4 className="font-display text-xl font-semibold text-navy-900">{s.title}</h4>
                  <p className="mt-2 text-slate-600">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default About;
