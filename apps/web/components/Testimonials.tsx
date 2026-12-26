import Image from "next/image";
import { SectionHeader } from "./site/SectionHeader";
import { Reveal } from "./motion/Reveal";
import { mediaUrl } from "@/lib/media";
import { testimonials } from "@/lib/site";

export default function Testimonials() {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeader eyebrow="Client stories" title="Trusted by the people we build for." align="split" />
        <Reveal as="ul" stagger className="mt-14 grid gap-4 md:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.name}>
              <figure className="card flex h-full flex-col justify-between gap-10 p-7">
                <blockquote className="text-[17px] leading-relaxed text-fg">
                  <span aria-hidden="true" className="mr-1 font-mono text-brand">
                    &ldquo;
                  </span>
                  {t.quote}
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <Image
                    src={mediaUrl(t.image)}
                    alt=""
                    width={40}
                    height={40}
                    className="size-10 rounded-full object-cover grayscale"
                  />
                  <span>
                    <span className="block text-sm font-medium text-fg">{t.name}</span>
                    <span className="block text-[13px] text-fg-subtle">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
