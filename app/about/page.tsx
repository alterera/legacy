import Image from "next/image";
import Timeline from "@/components/Timeline";
import Statics from "@/components/Statics";
import Collab from "@/components/Collab";
import { PageHero, HeroPanel } from "@/components/site/PageHero";
import { SectionHeader } from "@/components/site/SectionHeader";
import { CtaLink } from "@/components/site/CtaLink";
import { Icon3D, type Icon3DName } from "@/components/site/Icon3D";
import { mediaUrl } from "@/lib/media";

const values: { icon: Icon3DName; title: string; text: string }[] = [
  {
    icon: "rocket",
    title: "Deliver value",
    text: "Every feature has to earn its place by solving a real problem for you or your customers.",
  },
  {
    icon: "lock",
    title: "Build trust",
    text: "Clear estimates, honest timelines and open communication at every step.",
  },
  {
    icon: "chart",
    title: "Empower customers",
    text: "Software your team can run on its own, with the tools to grow it.",
  },
];

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="About us"
        title={
          <>
            We turn caffeine <span className="text-brand">into code.</span>
          </>
        }
        description="A team of passionate developers and dedicated professionals committed to helping you deliver exceptional value to your customers."
        actions={
          <>
            <CtaLink href="/get-quote">Start a project</CtaLink>
            <CtaLink href="/case-studies" variant="ghost-dark" arrow={false}>
              See our work
            </CtaLink>
          </>
        }
        aside={
          <HeroPanel>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-soft">
              Our vision
            </p>
            <p className="mt-3 font-display text-2xl font-semibold leading-snug">
              Delivering value, building trust and empowering customers.
            </p>
            <p className="mt-4 text-sm text-slate-300">
              Software enterprise · Guwahati, India
            </p>
          </HeroPanel>
        }
      />

      {/* Who we are */}
      <section className="bg-white py-16 md:py-24">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-5">
            <SectionHeader eyebrow="Who we are" title="Custom software for businesses of every size." />
            <div className="space-y-4 text-base leading-relaxed text-slate-600 md:text-lg">
              <p>
                A software development company established in 2024. We specialise in crafting
                custom websites, web applications and SaaS solutions for businesses of all sizes.
                Our mission is to deliver value, build trust and empower our clients through
                innovative, user-friendly software that drives success.
              </p>
              <p>
                Every business is unique. That&apos;s why we take the time to understand your goals
                and requirements before starting any project, then work closely with you to build
                something that meets your needs and exceeds your expectations.
              </p>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
            <Image
              src={mediaUrl("/assets/about/we.webp")}
              width={1200}
              height={900}
              alt="The Alterera Networks team at work"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-last overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 lg:order-first">
            <Image
              src={mediaUrl("/assets/about/data-centre-girl.webp")}
              width={1200}
              height={900}
              alt="An engineer working in a data centre"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-5">
            <SectionHeader eyebrow="Our story" title="To build or not to build." />
            <div className="space-y-4 text-base leading-relaxed text-slate-600 md:text-lg">
              <p>
                We started with a simple belief: technology should make life better, not more
                complicated. Since 2020, we&apos;ve been helping businesses turn their ideas into
                tools that solve real problems and create real value.
              </p>
              <p>
                We&apos;re not just here to write code. We&apos;re here to listen, understand your
                goals and build something that truly works for you. Whether it&apos;s a website, a
                web application or a platform that transforms how you do business, we start every
                project with the same question: &ldquo;How can we make this meaningful?&rdquo;
              </p>
              <p>
                Every project is a partnership, every solution is tailored, and every idea is
                treated with care. It&apos;s not just about technology; it&apos;s about creating
                something that matters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-16 md:py-24">
        <div className="container-page">
          <SectionHeader
            eyebrow="What we stand for"
            title="Three promises behind every project."
            align="split"
            description="Our vision in practice: how we decide what to build and how we work with you."
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {values.map((v) => (
              <li
                key={v.title}
                className="flex flex-col gap-5 rounded-3xl border border-slate-200 bg-white p-7"
              >
                <Icon3D name={v.icon} size="lg" interactive={false} />
                <div>
                  <h3 className="font-display text-xl font-semibold text-navy-900">{v.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{v.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-navy-900 py-16 text-white md:py-24">
        <div className="container-page">
          <SectionHeader eyebrow="Milestones" title="How we got here." tone="dark" />
          <Timeline />
        </div>
      </section>

      <Statics />
      <Collab />
    </main>
  );
}
