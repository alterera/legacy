"use client";

import Link from "next/link";
import {
  ArrowRightIcon,
  ChatCircleDotsIcon,
  ChecksIcon,
  EnvelopeSimpleIcon,
  FileTextIcon,
  PaperPlaneRightIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import { ContactAvatar } from "@/components/contact-avatar";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useMe, useStats } from "@/lib/client/queries";
import { contactName, listTime, numberFormat, percent } from "@/lib/format";
import { cn } from "@/lib/utils";
import { MessagesChart } from "./messages-chart";
import { StatTile, StatTileSkeleton } from "./stat-tile";

function greeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export function Dashboard() {
  const { data: me } = useMe();
  const { data: stats, isLoading, error } = useStats();

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">
            {/* `me` only loads in the browser, so the clock is read there, not at prerender. */}
            {me ? `${greeting()}${me.firstName ? `, ${me.firstName}` : ""}` : "Welcome back"}
          </h2>
          <p className="text-sm text-muted-foreground">
            {stats
              ? stats.conversations.unread > 0
                ? `${stats.conversations.unread} ${stats.conversations.unread === 1 ? "chat is" : "chats are"} waiting for a reply.`
                : "You're all caught up. No chats are waiting."
              : "Here's what's happening on WhatsApp."}
          </p>
        </div>
        <Link href="/inbox" className={cn(buttonVariants({ size: "lg" }), "h-9 px-4 text-sm")}>
          Open inbox <ArrowRightIcon />
        </Link>
      </div>

      {error && (
        <Card className="flex-row items-center gap-3 border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
          <WarningCircleIcon weight="fill" className="size-5 shrink-0" />
          Couldn&apos;t load the dashboard: {error.message}
        </Card>
      )}

      <section aria-label="Key numbers" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {isLoading || !stats ? (
          Array.from({ length: 4 }, (_, i) => <StatTileSkeleton key={i} />)
        ) : (
          <>
            <StatTile
              label="Unread chats"
              value={numberFormat.format(stats.conversations.unread)}
              detail={`${numberFormat.format(stats.conversations.unreadMessages)} unread messages`}
              icon={EnvelopeSimpleIcon}
              accent={stats.conversations.unread > 0}
            />
            <StatTile
              label="Open chats"
              value={numberFormat.format(stats.conversations.open)}
              detail="Active conversations"
              icon={ChatCircleDotsIcon}
            />
            <StatTile
              label="Today"
              value={numberFormat.format(stats.today.sent + stats.today.received)}
              detail={
                <>
                  <span className="text-foreground">{numberFormat.format(stats.today.received)}</span>{" "}
                  received · <span className="text-foreground">{numberFormat.format(stats.today.sent)}</span>{" "}
                  sent
                </>
              }
              icon={PaperPlaneRightIcon}
            />
            <StatTile
              label="Delivery rate · 7d"
              value={percent(stats.last7Days.deliveryRate)}
              detail={
                stats.last7Days.failed > 0 ? (
                  <span className="text-destructive">
                    {numberFormat.format(stats.last7Days.failed)} failed to deliver
                  </span>
                ) : (
                  "No failed messages"
                )
              }
              icon={ChecksIcon}
            />
          </>
        )}
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <MessagesChart series={stats?.series} />

        <div className="space-y-6">
          <Card className="gap-3">
            <CardHeader>
              <CardTitle className="font-heading text-sm">Needs reply</CardTitle>
              <CardDescription>Latest unread chats</CardDescription>
              <CardAction>
                <Link href="/inbox?filter=unread" className="text-xs font-medium text-brand-ink hover:underline">
                  View all
                </Link>
              </CardAction>
            </CardHeader>
            <CardContent className="px-2">
              {!stats ? (
                <div className="space-y-2 px-2">
                  {Array.from({ length: 3 }, (_, i) => (
                    <Skeleton key={i} className="h-12 w-full" />
                  ))}
                </div>
              ) : stats.needsReply.length === 0 ? (
                <div className="flex flex-col items-center gap-2 px-4 py-8 text-center">
                  <span className="grid size-10 place-items-center bg-signal-400/15 text-brand-ink">
                    <ChecksIcon className="size-5" />
                  </span>
                  <p className="text-sm font-medium">Inbox zero</p>
                  <p className="text-xs text-muted-foreground">New customer messages will show up here.</p>
                </div>
              ) : (
                <ul>
                  {stats.needsReply.map((conversation) => {
                    const name = contactName(conversation.channelIdentity);
                    return (
                      <li key={conversation.id}>
                        <Link
                          href={`/inbox?c=${conversation.id}`}
                          className="flex items-center gap-3 px-2 py-2.5 transition-colors hover:bg-muted"
                        >
                          <ContactAvatar name={name} seed={conversation.channelIdentity.waId} className="size-9" />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline justify-between gap-2">
                              <p className="truncate text-sm font-medium">{name}</p>
                              <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                                {listTime(conversation.lastMessageAt)}
                              </span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <p className="truncate text-xs text-muted-foreground">
                                {conversation.lastMessagePreview ?? "No messages yet"}
                              </p>
                              <span className="grid h-5 min-w-5 shrink-0 place-items-center bg-signal-400 px-1 font-mono text-[10px] font-semibold text-navy-800">
                                {conversation.unreadCount}
                              </span>
                            </div>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </CardContent>
          </Card>

          <Card className="gap-3">
            <CardHeader>
              <CardTitle className="font-heading text-sm">Message templates</CardTitle>
              <CardDescription>Needed to message customers after 24 hours</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between gap-4">
              {!stats ? (
                <Skeleton className="h-10 w-32" />
              ) : (
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center bg-muted text-foreground/70">
                    <FileTextIcon weight="duotone" className="size-5" />
                  </span>
                  <div>
                    <p className="font-mono text-xl font-semibold tabular-nums">
                      {stats.templates.approved}
                      <span className="text-sm font-normal text-muted-foreground"> / {stats.templates.total}</span>
                    </p>
                    <p className="text-xs text-muted-foreground">approved</p>
                  </div>
                </div>
              )}
              <Link href="/templates" className={cn(buttonVariants({ variant: "outline" }))}>
                Manage
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
