import { CtaLink } from "./site/CtaLink";
import { Eyebrow } from "./site/SectionHeader";
import { contact } from "@/lib/site";

/** Closing call to action. Shared by the homepage and inner pages. */
const Collab = () => {
  return (
    <section className="bg-white pb-20 pt-4 md:pb-28">
      <div className="container-page">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy-800 px-6 py-16 text-center text-white md:px-16 md:py-24">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
          <div aria-hidden="true" className="absolute -bottom-40 left-1/2 -z-10 h-80 w-[700px] -translate-x-1/2 rounded-full bg-brand/40 blur-[100px]" />

          <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
            <Eyebrow tone="dark">Open for collaboration</Eyebrow>
            <h2 className="font-display text-3xl font-semibold leading-tight md:text-5xl">
              Have a project in mind? Let&apos;s build it together.
            </h2>
            <p className="text-slate-300 md:text-lg">
              Book a free consultation. We&apos;ll review your idea and reply with
              a clear plan, timeline and estimate.
            </p>
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              <CtaLink href="/get-quote">Get a free quote</CtaLink>
              <CtaLink href={`mailto:${contact.email}`} variant="ghost-dark" arrow={false}>
                {contact.email}
              </CtaLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Collab;
