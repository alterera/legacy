"use client";

import { Mail, MessageCircle, Phone } from "lucide-react";
import { contact, socialLinks } from "@/lib/site";
import { IconTile } from "@/components/site/IconTile";
import { LeadForm } from "./LeadForm";

const whatsappUrl = socialLinks.find((s) => s.name === "WhatsApp")?.url ?? "https://wa.me/919906514212";

export function whatsappLink(text: string) {
  return `${whatsappUrl}?text=${encodeURIComponent(text)}`;
}

export function ContactBlock() {
  const options = [
    {
      label: "WhatsApp",
      detail: "Chat with the team",
      href: whatsappLink("Hi Alterera, I came from your website and would like to talk about a project."),
      icon: MessageCircle,
      external: true,
    },
    { label: "Call", detail: contact.phone, href: contact.phoneHref, icon: Phone, external: false },
    { label: "Email", detail: contact.email, href: `mailto:${contact.email}`, icon: Mail, external: false },
  ];

  return (
    <div className="space-y-3">
      <ul className="grid gap-2.5 sm:grid-cols-3">
        {options.map(({ label, detail, href, icon: Icon, external }, i) => (
          <li key={label} className="motion-safe:animate-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="card group flex h-full items-center gap-3 p-4 transition-colors hover:bg-surface-hover"
            >
              <IconTile icon={Icon} size="sm" />
              <span className="min-w-0">
                <span className="block text-sm font-medium text-fg">{label}</span>
                <span className="block truncate text-[13px] text-fg-subtle">{detail}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="px-1 pt-1 text-[13px] text-fg-muted">Or leave your details and we&apos;ll get back to you:</p>
      <LeadForm formType="Homepage chat: contact" submitLabel="Request a callback" />
    </div>
  );
}
