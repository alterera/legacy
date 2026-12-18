import type { Metadata } from "next";
import { Suspense } from "react";
import { Inbox } from "@/components/inbox/inbox";
import { PageHeader } from "@/components/shell/page-header";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Inbox" };

export default function InboxPage() {
  return (
    <div className="flex h-svh flex-col">
      <PageHeader title="Inbox" description="Reply to customers on the company WhatsApp number" />
      {/* Inbox reads the URL (?c=, ?filter=), which is per-request. */}
      <Suspense fallback={<Skeleton className="m-4 flex-1" />}>
        <Inbox />
      </Suspense>
    </div>
  );
}
