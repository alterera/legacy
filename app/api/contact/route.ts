import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { checkOrigin, escapeHtml, getClientIp, rateLimit } from "@/lib/api-utils";
import { contactFormSchema } from "@/lib/validations";

export const runtime = "nodejs";

function getTransporter() {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASSWORD;
  if (!user || !pass) {
    throw new Error("Email credentials not configured");
  }
  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

export async function POST(request: Request) {
  try {
    if (!checkOrigin(request)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const ip = getClientIp(request);
    if (!rateLimit(`contact:${ip}`, 5, 60_000)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const servicesHtml = data.selectedServices?.length
      ? `<ul>${data.selectedServices.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>`
      : "";
    const budget =
      typeof data.estimatedBudget === "number"
        ? data.estimatedBudget.toLocaleString()
        : data.estimatedBudget
          ? escapeHtml(String(data.estimatedBudget))
          : "";

    const transporter = getTransporter();
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `New Contact Form Submission - ${escapeHtml(data.formType || "General")}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Form Type:</strong> ${escapeHtml(data.formType || "General")}</p>
        ${data.projectName ? `<p><strong>Project Name:</strong> ${escapeHtml(data.projectName)}</p>` : ""}
        ${data.projectCategory ? `<p><strong>Project Category:</strong> ${escapeHtml(data.projectCategory)}</p>` : ""}
        <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
        ${data.phone ? `<p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>` : ""}
        ${data.subject ? `<p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>` : ""}
        ${servicesHtml ? `<p><strong>Selected Services:</strong></p>${servicesHtml}` : ""}
        ${data.timeline ? `<p><strong>Timeline:</strong> ${escapeHtml(data.timeline)}</p>` : ""}
        ${budget ? `<p><strong>Estimated Budget:</strong> ₹${budget}</p>` : ""}
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(data.message)}</p>
      `,
    });

    return NextResponse.json({ message: "Email sent successfully" }, { status: 200 });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
