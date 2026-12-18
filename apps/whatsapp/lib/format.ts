import {
  format,
  formatDistanceToNowStrict,
  isThisWeek,
  isToday,
  isYesterday,
} from "date-fns";
import type { ChannelIdentity, Message, StaffUser } from "./types";

/** WhatsApp IDs are digits with the country code: show them as +91 98765 43210. */
export function formatPhone(waId: string | null | undefined): string {
  if (!waId) return "Unknown number";
  const digits = waId.replace(/\D/g, "");
  if (digits.startsWith("91") && digits.length === 12) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return `+${digits}`;
}

export function contactName(identity: Pick<ChannelIdentity, "profileName" | "waId">): string {
  return identity.profileName?.trim() || formatPhone(identity.waId);
}

export function initials(name: string): string {
  if (name.startsWith("+")) return "#";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase() || "?";
}

export function staffName(user: Pick<StaffUser, "firstName" | "lastName" | "email">): string {
  const name = [user.firstName, user.lastName].filter(Boolean).join(" ");
  return name || user.email;
}

/** Conversation list timestamps: 14:05 · Yesterday · Mon · 12 Dec */
export function listTime(iso: string | null): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (isToday(date)) return format(date, "HH:mm");
  if (isYesterday(date)) return "Yesterday";
  if (isThisWeek(date, { weekStartsOn: 1 })) return format(date, "EEE");
  return format(date, "d MMM");
}

export function dayLabel(date: Date): string {
  if (isToday(date)) return "Today";
  if (isYesterday(date)) return "Yesterday";
  return format(date, "EEEE, d MMMM yyyy");
}

export function timeOfDay(iso: string): string {
  return format(new Date(iso), "HH:mm");
}

export function relative(iso: string | null): string {
  if (!iso) return "never";
  return formatDistanceToNowStrict(new Date(iso), { addSuffix: true });
}

export function percent(value: number | null): string {
  if (value === null) return "—";
  return `${Math.round(value * 1000) / 10}%`;
}

export const numberFormat = new Intl.NumberFormat("en-IN");

/** Readable text for a message bubble, from either an outbound or an inbound (Meta) payload. */
export function messageText(message: Message): { text: string; label?: string } {
  const c = message.content as Record<string, unknown>;

  if (message.direction === "outbound") {
    if (message.type === "text") return { text: String(c.body ?? "") };
    if (message.type === "template") {
      return { text: String(c.templateName ?? "template"), label: "Template" };
    }
    return { text: String(c.caption ?? ""), label: capitalize(message.type) };
  }

  // Inbound: Meta's message object, e.g. { type: "text", text: { body } }.
  switch (message.type) {
    case "text":
      return { text: String((c.text as { body?: string } | undefined)?.body ?? "") };
    case "image":
    case "video":
    case "document": {
      const media = c[message.type] as { caption?: string; filename?: string } | undefined;
      return {
        text: media?.caption ?? media?.filename ?? "",
        label: capitalize(message.type),
      };
    }
    case "audio":
      return { text: "", label: "Voice message" };
    case "interactive": {
      const reply = c.interactive as
        | { button_reply?: { title?: string }; list_reply?: { title?: string } }
        | undefined;
      return {
        text: reply?.button_reply?.title ?? reply?.list_reply?.title ?? "",
        label: "Reply",
      };
    }
    default: {
      const button = c.button as { text?: string } | undefined;
      if (button?.text) return { text: button.text, label: "Button" };
      return { text: "", label: `Unsupported message (${String(c.type ?? "unknown")})` };
    }
  }
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
