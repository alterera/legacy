"use client";

import { useId, useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { contactFormSchema } from "@/lib/validations";
import { contact } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ctaClass } from "@/components/site/CtaLink";
import { fieldClass } from "@/components/site/Field";

interface LeadFormProps {
  formType: string;
  /** Pre-filled message, e.g. the project brief from the planner. */
  defaultMessage?: string;
  selectedServices?: string[];
  timeline?: string;
  projectCategory?: string;
  submitLabel?: string;
}

type Status = "idle" | "sending" | "sent" | "error";

/** Sends a lead through the existing /api/contact route (email to the team). */
export function LeadForm({
  formType,
  defaultMessage = "",
  selectedServices,
  timeline,
  projectCategory,
  submitLabel = "Send to Alterera",
}: LeadFormProps) {
  const id = useId();
  const [values, setValues] = useState({ name: "", email: "", phone: "", message: defaultMessage });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof values, string>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const set = (key: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      ...values,
      phone: values.phone || undefined,
      formType,
      selectedServices,
      timeline,
      projectCategory,
    };
    const parsed = contactFormSchema.safeParse(payload);
    if (!parsed.success) {
      const next: typeof errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof typeof values;
        if (key in values && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="card flex items-start gap-3 p-4 motion-safe:animate-fade-up">
        <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand" />
        <p className="text-sm leading-relaxed text-fg">
          Thanks{values.name ? `, ${values.name.split(" ")[0]}` : ""}. Your message is with the Alterera team and
          we&apos;ll reach out at {values.email}.
        </p>
      </div>
    );
  }

  const field = (key: "name" | "email" | "phone", label: string, type: string, autoComplete: string, required = true) => (
    <div>
      <label htmlFor={`${id}-${key}`} className="mb-1.5 block text-[13px] font-medium text-fg">
        {label}
        {!required && <span className="font-normal text-fg-subtle"> (optional)</span>}
      </label>
      <input
        id={`${id}-${key}`}
        type={type}
        autoComplete={autoComplete}
        value={values[key]}
        onChange={set(key)}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `${id}-${key}-error` : undefined}
        className={cn(fieldClass, "h-11 rounded-xl")}
      />
      {errors[key] && (
        <p id={`${id}-${key}-error`} className="mt-1 text-xs text-brand-text">
          {errors[key]}
        </p>
      )}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="card space-y-3 p-4 sm:p-5">
      <div className="grid gap-3 sm:grid-cols-2">
        {field("name", "Your name", "text", "name")}
        {field("email", "Email", "email", "email")}
      </div>
      {field("phone", "Phone or WhatsApp", "tel", "tel", false)}
      <div>
        <label htmlFor={`${id}-message`} className="mb-1.5 block text-[13px] font-medium text-fg">
          Message
        </label>
        <textarea
          id={`${id}-message`}
          rows={4}
          value={values.message}
          onChange={set("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${id}-message-error` : undefined}
          placeholder="What would you like to build?"
          className={cn(fieldClass, "resize-y py-3 leading-relaxed")}
        />
        {errors.message && (
          <p id={`${id}-message-error`} className="mt-1 text-xs text-brand-text">
            {errors.message}
          </p>
        )}
      </div>
      {status === "error" && (
        <p role="alert" className="text-sm text-brand-text">
          Couldn&apos;t send that. Please try again, or email{" "}
          <a href={`mailto:${contact.email}`} className="underline">
            {contact.email}
          </a>
          .
        </p>
      )}
      <button type="submit" className={ctaClass("primary", "md", "w-full sm:w-auto")} disabled={status === "sending"}>
        {status === "sending" ? <Loader2 aria-hidden="true" className="animate-spin" /> : <Send aria-hidden="true" />}
        {status === "sending" ? "Sending…" : submitLabel}
      </button>
    </form>
  );
}
