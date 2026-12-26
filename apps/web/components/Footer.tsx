import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LogoMark, Wordmark } from "@/components/brand/Logo";
import { Reveal } from "@/components/motion/Reveal";
import { SHOP_URL, contact, services, socialLinks } from "@/lib/site";

const company = [
  { title: "Case studies", href: "/case-studies" },
  { title: "Products", href: "/products" },
  { title: "About", href: "/about" },
  { title: "Blog", href: "/blogs" },
  { title: "Contact", href: "/contact" },
  { title: "Get a quote", href: "/get-quote" },
];

const legal = [
  { title: "Privacy", href: "/privacy-policy" },
  { title: "Terms", href: "/terms-of-use" },
  { title: "Refunds", href: "/refund-policy" },
];

const linkClass = "text-sm text-fg-muted transition-colors hover:text-fg";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-bg">
      <div className="container-page pt-16 md:pt-24">
        <Reveal className="grid gap-12 lg:grid-cols-[1.2fr_2fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <LogoMark className="size-9" />
            <p className="max-w-sm text-2xl font-semibold leading-tight tracking-tight text-fg">
              Software, AI and cloud for growing businesses.
            </p>
            <address className="flex flex-col gap-1.5 text-sm not-italic text-fg-muted">
              <span>{contact.addressLines.join(", ")}</span>
              <a href={contact.phoneHref} className="w-fit hover:text-fg">
                {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`} className="w-fit hover:text-fg">
                {contact.email}
              </a>
            </address>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <nav aria-label="Services">
              <h2 className="label-mono text-fg-subtle">Services</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {services.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} className={linkClass}>
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Company">
              <h2 className="label-mono text-fg-subtle">Company</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {company.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkClass}>
                      {l.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <a href={SHOP_URL} className={`${linkClass} inline-flex items-center gap-1`}>
                    Shop <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </a>
                </li>
              </ul>
            </nav>
            <nav aria-label="Social media">
              <h2 className="label-mono text-fg-subtle">Follow</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {socialLinks.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${linkClass} inline-flex items-center gap-1`}
                    >
                      {s.name}
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col gap-4 border-t border-border py-6 text-[13px] text-fg-subtle md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Alterera Networks Pvt. Ltd.</p>
          <ul className="flex flex-wrap gap-6">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-fg">
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Sign-off: the wordmark, edge to edge, fading into the page */}
      <div aria-hidden="true" className="container-page pb-6">
        <Wordmark className="h-auto w-full text-fg opacity-[0.06] dark:opacity-[0.08]" />
      </div>
    </footer>
  );
}
