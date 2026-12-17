"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { ArrowRight, CalendarClock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero, HeroPanel } from "@/components/site/PageHero";
import { Icon3D, type Icon3DName } from "@/components/site/Icon3D";
import { Field, SubmitButton, inputClass, textareaClass } from "@/components/site/Field";
import { contactFormSchema } from "@/lib/validations";
import { contact } from "@/lib/site";
import type { ContactFormData } from "@/types/contact";

const channels: { icon: Icon3DName; title: string; description: string; email: string; time: string }[] = [
  {
    icon: "envelope",
    title: "General inquiry",
    description: "Questions about our services, pricing or a new project.",
    email: "hello@alterera.net",
    time: "Response within 24 hours",
  },
  {
    icon: "rocket",
    title: "Careers",
    description: "Send us your resume for current and future openings.",
    email: "careers@alterera.net",
    time: "Response within 72 hours",
  },
  {
    icon: "gear",
    title: "Technical support",
    description: "For existing clients who need help with a live product.",
    email: "support@alterera.net",
    time: "Response within 12 hours",
  },
];

export default function ContactPage() {
  const [pending, setPending] = useState(false);
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });
  const { errors } = form.formState;

  const onSubmit = async (data: ContactFormData) => {
    try {
      setPending(true);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, formType: "Contact Form" }),
      });
      if (!res.ok) throw new Error("Request failed");
      toast.success("Message sent. We'll be in touch soon.");
      form.reset();
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Couldn't send your message. Please try again or email hello@alterera.net.");
    } finally {
      setPending(false);
    }
  };

  const describedBy = (name: keyof ContactFormData) =>
    errors[name] ? `contact-${name}-error` : undefined;

  return (
    <main id="main">
      <PageHero
        eyebrow="Contact"
        title="Let's start a conversation."
        description="Have a project in mind? Tell us about it and we'll help you work out the best way to bring it to life."
        aside={
          <HeroPanel className="flex flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-soft">
              Quick contact
            </p>
            <a
              href={contact.phoneHref}
              className="flex min-h-11 items-center gap-3 rounded-xl text-lg font-medium text-white hover:text-brand-soft"
            >
              <Phone aria-hidden="true" className="size-5 text-brand-soft" />
              {contact.phone}
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="flex min-h-11 items-center gap-3 rounded-xl text-lg font-medium text-white hover:text-brand-soft"
            >
              <Mail aria-hidden="true" className="size-5 text-brand-soft" />
              {contact.email}
            </a>
          </HeroPanel>
        }
      />

      {/* Channels */}
      <section className="bg-white pt-14 md:pt-20">
        <div className="container-page">
          <ul className="grid gap-5 md:grid-cols-3">
            {channels.map((c) => (
              <li key={c.email}>
                <a
                  href={`mailto:${c.email}`}
                  className="group flex h-full flex-col gap-5 rounded-3xl border border-slate-200 bg-white p-7 transition-colors hover:border-slate-300 hover:bg-slate-50"
                >
                  <Icon3D name={c.icon} size="lg" />
                  <div className="flex-1">
                    <h2 className="font-display text-xl font-semibold text-navy-900">{c.title}</h2>
                    <p className="mt-2 text-slate-600">{c.description}</p>
                  </div>
                  <div className="flex flex-col gap-1 border-t border-slate-200 pt-4">
                    <span className="inline-flex items-center gap-2 font-semibold text-brand-ink">
                      {c.email}
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5"
                      />
                    </span>
                    <span className="text-sm text-slate-500">{c.time}</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Form + office */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-page grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 md:p-10">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <h2 className="font-display text-2xl font-semibold text-navy-900 md:text-3xl">
                  Send us a message
                </h2>
                <p className="mt-2 text-slate-600">
                  Fill out the form and we&apos;ll get back to you as soon as possible.
                </p>
              </div>
              <a
                href="mailto:hello@alterera.net?subject=Meeting%20request"
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-sm font-semibold text-navy-800 transition-colors hover:border-slate-400 hover:bg-slate-100"
              >
                <CalendarClock aria-hidden="true" className="size-4" />
                Request a meeting
              </a>
            </div>

            <form
              onSubmit={form.handleSubmit(onSubmit)}
              noValidate
              className="mt-8 grid gap-5 md:grid-cols-2"
            >
              <Field id="contact-name" label="Name" error={errors.name?.message}>
                <input
                  id="contact-name"
                  autoComplete="name"
                  className={inputClass}
                  aria-invalid={!!errors.name}
                  aria-describedby={describedBy("name")}
                  {...form.register("name")}
                />
              </Field>
              <Field id="contact-email" label="Email" error={errors.email?.message}>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  className={inputClass}
                  aria-invalid={!!errors.email}
                  aria-describedby={describedBy("email")}
                  {...form.register("email")}
                />
              </Field>
              <Field
                id="contact-subject"
                label="Subject"
                optional
                error={errors.subject?.message}
                className="md:col-span-2"
              >
                <input
                  id="contact-subject"
                  className={inputClass}
                  aria-invalid={!!errors.subject}
                  aria-describedby={describedBy("subject")}
                  {...form.register("subject")}
                />
              </Field>
              <Field
                id="contact-message"
                label="Message"
                error={errors.message?.message}
                className="md:col-span-2"
              >
                <textarea
                  id="contact-message"
                  rows={6}
                  placeholder="What are you building, and how can we help?"
                  className={textareaClass}
                  aria-invalid={!!errors.message}
                  aria-describedby={describedBy("message")}
                  {...form.register("message")}
                />
              </Field>
              <div className="md:col-span-2">
                <SubmitButton pending={pending} className="md:w-auto md:px-10">
                  Send message
                  <ArrowRight aria-hidden="true" className="size-4" />
                </SubmitButton>
              </div>
            </form>
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-3xl bg-navy-800 p-7 text-white">
              <Icon3D name="office" tone="dark" size="lg" interactive={false} />
              <h2 className="mt-5 font-display text-xl font-semibold">Visit our office</h2>
              <address className="mt-3 flex gap-3 not-italic text-slate-300">
                <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-soft" />
                <span>
                  {contact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </address>
            </div>
            <div className="min-h-[280px] flex-1 overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
              <iframe
                title="Alterera Networks office location on Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3580.359727713303!2d91.7590766!3d26.1849739!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x375a598f686e15b1%3A0xcc0da3e76387cb7f!2sAlterera%20Networks!5e0!3m2!1sen!2sin!4v1741788434260!5m2!1sen!2sin"
                className="h-full min-h-[280px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
