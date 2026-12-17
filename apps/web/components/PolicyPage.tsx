import Link from "next/link";
import { format } from "date-fns";
import type { PortableTextBlock } from "@portabletext/react";
import { PageHero } from "@/components/site/PageHero";
import { RichText } from "@/components/site/RichText";
import { cn } from "@/lib/utils";

const policies = [
  { href: "/privacy-policy", label: "Privacy policy" },
  { href: "/terms-of-use", label: "Terms of use" },
  { href: "/refund-policy", label: "Refund policy" },
];

interface PolicyPageProps {
  /** Path of this page, to mark it in the side navigation. */
  path: string;
  title?: string;
  lastUpdated?: string;
  content?: PortableTextBlock[];
}

/** Legal page: navy header, readable column and links to the other policies. */
export default function PolicyPage({ path, title, lastUpdated, content }: PolicyPageProps) {
  const current = policies.find((p) => p.href === path);
  return (
    <main id="main">
      <PageHero
        eyebrow="Legal"
        title={title || current?.label || "Policy"}
        description={
          lastUpdated ? `Last updated ${format(new Date(lastUpdated), "MMMM d, yyyy")}` : undefined
        }
      />
      <section className="bg-white py-14 md:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
          <nav aria-label="Legal" className="lg:sticky lg:top-24 lg:self-start">
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {policies.map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    aria-current={p.href === path ? "page" : undefined}
                    className={cn(
                      "block rounded-full px-4 py-2 text-sm font-medium transition-colors lg:rounded-xl",
                      p.href === path ? "bg-navy-800 text-white" : "text-slate-600 hover:bg-slate-100 hover:text-navy-900"
                    )}
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {content?.length ? (
            <RichText value={content} className="max-w-[72ch]" />
          ) : (
            <p className="text-slate-600">This policy is being updated. Please check back soon.</p>
          )}
        </div>
      </section>
    </main>
  );
}
