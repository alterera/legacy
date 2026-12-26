import Image from "next/image";
import { ChartNoAxesCombined, Handshake, Rocket } from "lucide-react";
import Timeline from "@/components/Timeline";
import Statics from "@/components/Statics";
import Collab from "@/components/Collab";
import { PageHero, HeroPanel, PanelLabel } from "@/components/site/PageHero";
import { SectionHeader } from "@/components/site/SectionHeader";
import { CtaLink } from "@/components/site/CtaLink";
import { IconTile } from "@/components/site/IconTile";
import { Reveal } from "@/components/motion/Reveal";
import { mediaUrl } from "@/lib/media";

const values = [
  {
    icon: Rocket,
    title: "Deliver value",
    text: "Every feature has to earn its place by solving a real problem for you or your customers.",
  },
  {
    icon: Handshake,
    title: "Build trust",
    text: "Clear estimates, honest timelines and open communication at every step.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Empower customers",
    text: "Software your team can run on its own, with the tools to grow it.",
  },
];

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="About us"
        title="We turn caffeine into code."
        description="A team of passionate developers and dedicated professionals committed to helping you deliver exceptional value to your customers."
        actions={
          <>
            <CtaLink href="/get-quote" variant="primary" arrow>
              Start a project
            </CtaLink>
            <CtaLink href="/case-studies" variant="outline">
              See our work
            </CtaLink>
          </>
        }
        aside={
          <HeroPanel>
            <PanelLabel>Our vision</PanelLabel>
            <p className="mt-3 text-2xl font-semibold leading-snug tracking-tight text-fg">
              Delivering value, building trust and empowering customers.
            </p>
            <p className="mt-4 text-sm text-fg-muted">Software enterprise · Guwahati, India</p>
          </HeroPanel>
        }
      />

      {/* Who we are */}
      <section className="section-y">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-6">
            <SectionHeader eyebrow="Who we are" title="Custom software for businesses of every size." />
            <Reveal className="space-y-4 text-base leading-relaxed text-fg-muted md:text-lg">
              <p>
                A software development company established in 2024. We specialise in crafting custom websites, web
                applications and SaaS solutions for businesses of all sizes. Our mission is to deliver value, build
                trust and empower our clients through innovative, user-friendly software that drives success.
              </p>
              <p>
                Every business is unique. That&apos;s why we take the time to understand your goals and requirements
                before starting any project, then work closely with you to build something that meets your needs and
                exceeds your expectations.
              </p>
            </Reveal>
          </div>
          <Reveal className="overflow-hidden rounded-3xl border border-border bg-muted">
            <Image
              src={mediaUrl("/assets/about/we.webp")}
              width={1200}
              height={900}
              alt="The Alterera Networks team at work"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="section-y border-t border-border bg-bg-subtle">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="order-last overflow-hidden rounded-3xl border border-border bg-muted lg:order-first">
            <Image
              src={mediaUrl("/assets/about/data-centre-girl.webp")}
              width={1200}
              height={900}
              alt="An engineer working in a data centre"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </Reveal>
          <div className="flex flex-col gap-6">
            <SectionHeader eyebrow="Our story" title="To build or not to build." />
            <Reveal className="space-y-4 text-base leading-relaxed text-fg-muted md:text-lg">
              <p>
                We started with a simple belief: technology should make life better, not more complicated. Since 2020,
                we&apos;ve been helping businesses turn their ideas into tools that solve real problems and create real
                value.
              </p>
              <p>
                We&apos;re not just here to write code. We&apos;re here to listen, understand your goals and build
                something that truly works for you. Whether it&apos;s a website, a web application or a platform that
                transforms how you do business, we start every project with the same question: &ldquo;How can we make
                this meaningful?&rdquo;
              </p>
              <p>
                Every project is a partnership, every solution is tailored, and every idea is treated with care.
                It&apos;s not just about technology; it&apos;s about creating something that matters.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-y border-t border-border">
        <div className="container-page">
          <SectionHeader
            eyebrow="What we stand for"
            title="Three promises behind every project."
            align="split"
            description="Our vision in practice: how we decide what to build and how we work with you."
          />
          <Reveal as="ul" stagger className="mt-14 grid gap-4 md:grid-cols-3">
            {values.map((v) => (
              <li key={v.title} className="card group flex flex-col gap-8 p-7 transition-colors hover:bg-surface-hover">
                <IconTile icon={v.icon} />
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-fg">{v.title}</h3>
                  <p className="mt-2 leading-relaxed text-fg-muted">{v.text}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-y border-t border-border bg-bg-subtle">
        <div className="container-page">
          <SectionHeader eyebrow="Milestones" title="How we got here." />
          <Timeline />
        </div>
      </section>

      <Statics />
      <Collab />
    </main>
  );
}
