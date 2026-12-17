"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { ArrowUpRight, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { contactFormSchema } from "@/lib/validations";
import { ContactFormData } from "@/types/contact";
import { SHOP_URL, contact, navLinks, services, socialLinks } from "@/lib/site";

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-white placeholder:text-slate-500 transition-colors focus:border-brand focus:bg-white/[0.08] focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-red-400";

const Footer = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", email: "", message: "" },
  });
  const { errors } = form.formState;

  const onSubmit = async (data: ContactFormData) => {
    try {
      setIsSubmitting(true);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, formType: "Footer Contact Form" }),
      });
      if (!response.ok) throw new Error("Failed to send message");
      toast.success("Thanks! We'll get back to you within 24 hours.");
      form.reset();
    } catch (error: unknown) {
      console.error("Error sending message:", error);
      toast.error("Couldn't send your message. Please try again or email us.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="container-page grid gap-14 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        {/* Left: brand, links, contact */}
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-5">
            <Image src="/logo-green.svg" width={3231} height={466} alt="Alterera" className="h-6 w-auto self-start" />
            <p className="max-w-md font-display text-2xl font-medium leading-snug text-white md:text-3xl">
              Let&apos;s start a conversation and create something great together.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <nav aria-label="Services">
              <h2 className="text-sm font-semibold text-white">Services</h2>
              <ul className="mt-4 flex flex-col gap-3 text-sm">
                {services.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} className="hover:text-white">{s.title}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Company">
              <h2 className="text-sm font-semibold text-white">Company</h2>
              <ul className="mt-4 flex flex-col gap-3 text-sm">
                                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-white">{l.title}</Link>
                  </li>
                ))}
                <li><a href={SHOP_URL} className="inline-flex items-center gap-1 hover:text-white">Shop <ArrowUpRight className="size-3.5" aria-hidden="true" /></a></li>
                <li><Link href="/get-quote" className="hover:text-white">Get a quote</Link></li>
              </ul>
            </nav>
            <nav aria-label="Social media">
              <h2 className="text-sm font-semibold text-white">Follow</h2>
              <ul className="mt-4 flex flex-col gap-3 text-sm">
                {socialLinks.map((s) => (
                  <li key={s.name}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">
                      {s.name}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <address className="flex flex-col gap-3 text-sm not-italic">
            <span className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-soft" aria-hidden="true" />
              <span>{contact.addressLines.join(", ")}</span>
            </span>
            <a href={contact.phoneHref} className="flex items-center gap-3 hover:text-white">
              <Phone className="size-4 text-brand-soft" aria-hidden="true" />
              {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className="flex items-center gap-3 hover:text-white">
              <Mail className="size-4 text-brand-soft" aria-hidden="true" />
              {contact.email}
            </a>
          </address>
        </div>

        {/* Right: quick contact form */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
          <h2 className="font-display text-xl font-semibold text-white">Send us a message</h2>
          <p className="mt-1 text-sm text-slate-400">We reply within 24 hours.</p>

          <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="mt-6 flex flex-col gap-4">
            <div>
              <label htmlFor="footer-name" className="mb-1.5 block text-sm font-medium text-slate-200">Name</label>
              <input
                id="footer-name"
                type="text"
                autoComplete="name"
                className={fieldClass}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "footer-name-error" : undefined}
                {...form.register("name")}
              />
              {errors.name && <p id="footer-name-error" className="mt-1.5 text-sm text-red-300">{errors.name.message}</p>}
            </div>
            <div>
              <label htmlFor="footer-email" className="mb-1.5 block text-sm font-medium text-slate-200">Email</label>
              <input
                id="footer-email"
                type="email"
                autoComplete="email"
                inputMode="email"
                className={fieldClass}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "footer-email-error" : undefined}
                {...form.register("email")}
              />
              {errors.email && <p id="footer-email-error" className="mt-1.5 text-sm text-red-300">{errors.email.message}</p>}
            </div>
            <div>
              <label htmlFor="footer-message" className="mb-1.5 block text-sm font-medium text-slate-200">How can we help?</label>
              <textarea
                id="footer-message"
                rows={4}
                className={fieldClass}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "footer-message-error" : undefined}
                {...form.register("message")}
              />
              {errors.message && <p id="footer-message-error" className="mt-1.5 text-sm text-red-300">{errors.message.message}</p>}
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-navy-950 transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
              {isSubmitting ? "Sending…" : "Send message"}
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Alterera Networks Pvt. Ltd.</p>
          <ul className="flex flex-wrap gap-6">
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms-of-use" className="hover:text-white">Terms of Use</Link></li>
            <li><Link href="/refund-policy" className="hover:text-white">Refund Policy</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
