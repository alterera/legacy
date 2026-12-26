import { CtaLink } from "./site/CtaLink";
import { Eyebrow } from "./site/SectionHeader";
import { SplitHeading } from "./motion/SplitHeading";
import { Reveal } from "./motion/Reveal";
import { contact } from "@/lib/site";

/** Closing call to action. Shared by the homepage and inner pages. */
export default function Collab() {
  return (
    <section className="section-y">
      <div className="container-page">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-inverse px-6 py-20 text-center text-inverse-fg md:px-16 md:py-28">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 opacity-[0.15] [background-image:radial-gradient(circle_at_1px_1px,currentColor_1px,transparent_0)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-40 left-1/2 -z-10 h-72 w-[640px] -translate-x-1/2 rounded-full bg-brand opacity-40 blur-[110px]"
          />
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
            <Eyebrow className="text-inverse-fg/60">Open for new projects</Eyebrow>
            <SplitHeading className="text-4xl font-semibold leading-[1.02] tracking-tight md:text-6xl">
              Have an idea? Let&apos;s build it together.
            </SplitHeading>
            <Reveal className="flex flex-col items-center gap-8">
              <p className="text-inverse-fg/70 md:text-lg">
                Book a free consultation. We&apos;ll review your idea and reply with a clear plan, timeline and
                estimate.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <CtaLink href="/get-quote" variant="primary" size="lg" arrow>
                  Get a free quote
                </CtaLink>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex h-12 items-center rounded-full border border-inverse-fg/20 px-6 text-[15px] font-medium transition-colors hover:bg-inverse-fg/10"
                >
                  {contact.email}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
