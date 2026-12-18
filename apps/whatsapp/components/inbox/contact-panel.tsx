"use client";

import { useState } from "react";
import { format } from "date-fns";
import { CheckIcon, CopyIcon } from "@phosphor-icons/react";
import { ContactAvatar } from "@/components/contact-avatar";
import { Separator } from "@/components/ui/separator";
import { useMessages } from "@/lib/client/queries";
import { contactName, formatPhone, relative } from "@/lib/format";
import type { ConversationDetail } from "@/lib/types";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-0.5">
      <dt className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">{label}</dt>
      <dd className="text-sm">{children}</dd>
    </div>
  );
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label={`Copy ${label}`}
      onClick={() => {
        void navigator.clipboard.writeText(value).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        });
      }}
      className="grid size-6 place-items-center text-muted-foreground hover:text-foreground"
    >
      {copied ? <CheckIcon className="size-3.5 text-brand-ink" /> : <CopyIcon className="size-3.5" />}
    </button>
  );
}

export function ContactPanel({ conversation }: { conversation: ConversationDetail }) {
  const identity = conversation.channelIdentity;
  const name = contactName(identity);
  const { data: messages } = useMessages(conversation.id);
  const window = conversation.messagingWindow;

  return (
    <div className="flex h-full flex-col overflow-y-auto">
      <div className="flex flex-col items-center gap-3 px-5 pt-8 pb-6 text-center">
        <ContactAvatar name={name} seed={identity.waId} className="size-16 [&_*]:text-base" />
        <div>
          <p className="font-heading text-base font-semibold">{name}</p>
          <p className="font-mono text-xs text-muted-foreground">{formatPhone(identity.waId)}</p>
        </div>
      </div>
      <Separator />
      <dl className="space-y-4 p-5">
        <Row label="WhatsApp number">
          <span className="flex items-center justify-between gap-2 font-mono">
            +{identity.waId}
            <CopyButton value={`+${identity.waId}`} label="number" />
          </span>
        </Row>
        <Row label="Profile name">{identity.profileName ?? "Not shared"}</Row>
        <Row label="Reply window">
          {window.isOpen && window.expiresAt
            ? `Open until ${format(new Date(window.expiresAt), "d MMM, HH:mm")}`
            : "Closed: templates only"}
        </Row>
        <Row label="Last message from customer">{relative(window.lastInboundAt)}</Row>
        <Row label="Status">
          <span className="capitalize">{conversation.status}</span>
        </Row>
        <Row label="Messages">{messages?.meta.total ?? "…"}</Row>
        <Row label="First contact">{format(new Date(identity.createdAt), "d MMM yyyy")}</Row>
      </dl>
    </div>
  );
}
