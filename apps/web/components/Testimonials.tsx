import Image from "next/image";
import { Quote } from "lucide-react";
import { SectionHeader } from "./site/SectionHeader";
import { mediaUrl } from "@/lib/media";

const testimonials = [
  {
    name: "Nipun Gupta",
    role: "Director, St. Vivekanand School",
    image: "/assets/testimonials/nipun.webp",
    quote:
      "Working with Alterera is smooth and productive. They did really well with our last two projects, which is why we are giving them our next project too.",
  },
  {
    name: "Chandan Baruah",
    role: "CEO & Founder, RentnGo",
    image: "/assets/testimonials/chandan.png",
    quote:
      "It's been 2 years with Alterera, and they consistently give us better results. Their innovation in design, content, and lead generation sets them apart.",
  },
  {
    name: "Karimul Islam",
    role: "Founder, Al Haq Education",
    image: "/assets/testimonials/karimul.png",
    quote:
      "Collaborating with Alterera, we are also getting new, innovative ideas that we could implement from our side to improve our business.",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container-page">
        <SectionHeader
          eyebrow="Client stories"
          title="Trusted by the people we build for."
          align="center"
        />

        <ul className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <li key={t.name}>
              <figure
                className={
                  i === 1
                    ? "flex h-full flex-col justify-between gap-8 rounded-3xl bg-navy-800 p-8 text-white"
                    : "flex h-full flex-col justify-between gap-8 rounded-3xl border border-slate-200 bg-slate-50 p-8"
                }
              >
                <div>
                  <Quote
                    aria-hidden="true"
                    className={i === 1 ? "size-8 text-brand-soft" : "size-8 text-brand-ink"}
                  />
                  <blockquote
                    className={
                      i === 1
                        ? "mt-5 text-lg leading-relaxed text-slate-100"
                        : "mt-5 text-lg leading-relaxed text-slate-700"
                    }
                  >
                    “{t.quote}”
                  </blockquote>
                </div>
                <figcaption className="flex items-center gap-4">
                  <Image
                    src={mediaUrl(t.image)}
                    alt=""
                    width={48}
                    height={48}
                    className="size-12 rounded-full object-cover"
                  />
                  <span>
                    <span className={i === 1 ? "block font-semibold" : "block font-semibold text-navy-900"}>
                      {t.name}
                    </span>
                    <span className={i === 1 ? "block text-sm text-slate-300" : "block text-sm text-slate-500"}>
                      {t.role}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Testimonials;
