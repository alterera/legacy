"use client";

import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { contactFormSchema } from "@/lib/validations";
import type { ContactFormData } from "@/types/contact";
import { Field, SubmitButton, inputClass, textareaClass } from "./Field";

interface InquiryFormProps {
  /** Sent to /api/contact so the team knows where the message came from. */
  formType: string;
  projectName?: string;
  projectCategory?: string;
  submitLabel?: string;
  messagePlaceholder?: string;
}

/** Short name/email/message form used in page sidebars. */
export function InquiryForm({
  formType,
  projectName,
  projectCategory,
  submitLabel = "Send message",
  messagePlaceholder = "Tell us what you have in mind",
}: InquiryFormProps) {
  const uid = useId();
  const [pending, setPending] = useState(false);
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", email: "", message: "" },
  });
  const { errors } = form.formState;

  const onSubmit = async (data: ContactFormData) => {
    try {
      setPending(true);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, projectName, projectCategory, formType }),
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

  const ids = { name: `${uid}-name`, email: `${uid}-email`, message: `${uid}-message` };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      <Field id={ids.name} label="Name" error={errors.name?.message}>
        <input
          id={ids.name}
          autoComplete="name"
          className={inputClass}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? `${ids.name}-error` : undefined}
          {...form.register("name")}
        />
      </Field>
      <Field id={ids.email} label="Work email" error={errors.email?.message}>
        <input
          id={ids.email}
          type="email"
          autoComplete="email"
          className={inputClass}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? `${ids.email}-error` : undefined}
          {...form.register("email")}
        />
      </Field>
      <Field id={ids.message} label="Message" error={errors.message?.message}>
        <textarea
          id={ids.message}
          rows={4}
          placeholder={messagePlaceholder}
          className={textareaClass}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? `${ids.message}-error` : undefined}
          {...form.register("message")}
        />
      </Field>
      <SubmitButton pending={pending}>{submitLabel}</SubmitButton>
    </form>
  );
}
