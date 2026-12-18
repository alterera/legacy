"use client";

import { useTheme } from "next-themes";
import {
  CheckCircleIcon,
  DesktopIcon,
  MinusCircleIcon,
  MoonIcon,
  SunIcon,
} from "@phosphor-icons/react";
import { roleLabel } from "@/components/shell/user-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useMounted } from "@/hooks/use-client-values";
import { useConversations, useMe } from "@/lib/client/queries";
import { initials, staffName } from "@/lib/format";
import type { Role } from "@/lib/types";
import { cn } from "@/lib/utils";

const CAPABILITIES: Array<{ label: string; roles: Role[] }> = [
  { label: "Read chats, contacts and templates", roles: ["viewer", "operator", "admin", "super_admin"] },
  { label: "Reply to customers and send templates", roles: ["operator", "admin", "super_admin"] },
  { label: "Open, close and archive chats", roles: ["operator", "admin", "super_admin"] },
  { label: "Sync templates from Meta", roles: ["admin", "super_admin"] },
];

const THEMES = [
  { value: "light", label: "Light", icon: SunIcon },
  { value: "dark", label: "Dark", icon: MoonIcon },
  { value: "system", label: "System", icon: DesktopIcon },
];

export function Settings() {
  const { data: me, isLoading, error } = useMe();
  const { data: conversations } = useConversations({ status: "all" });
  const { theme, setTheme } = useTheme();
  // next-themes only knows the theme after mount.
  const mounted = useMounted();

  const phoneNumberId = conversations?.items[0]?.phoneNumberId;

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 p-4 md:p-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-heading text-sm">Profile</CardTitle>
          <CardDescription>Managed by an Alterera admin in the central API.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading || !me ? (
            <div className="flex items-center gap-4">
              <Skeleton className="size-14" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-3 w-56" />
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Avatar className="size-14 rounded-none">
                <AvatarFallback className="rounded-none bg-signal-400 font-mono text-base font-semibold text-navy-800">
                  {initials(staffName(me))}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="truncate font-semibold">{staffName(me)}</p>
                <p className="truncate text-sm text-muted-foreground">{me.email}</p>
                <Badge variant="secondary" className="mt-1.5 font-mono capitalize">
                  {roleLabel(me.roles)}
                </Badge>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-heading text-sm">What you can do</CardTitle>
          <CardDescription>Based on your role.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2.5">
            {CAPABILITIES.map((capability) => {
              const allowed = !!me?.roles.some((role) => capability.roles.includes(role));
              return (
                <li key={capability.label} className="flex items-center gap-2.5 text-sm">
                  {allowed ? (
                    <CheckCircleIcon weight="fill" className="size-4 text-brand-ink" aria-label="Allowed" />
                  ) : (
                    <MinusCircleIcon className="size-4 text-muted-foreground" aria-label="Not allowed" />
                  )}
                  <span className={cn(!allowed && "text-muted-foreground")}>{capability.label}</span>
                </li>
              );
            })}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-heading text-sm">Appearance</CardTitle>
          <CardDescription>Saved in this browser.</CardDescription>
        </CardHeader>
        <CardContent>
          <div role="radiogroup" aria-label="Theme" className="grid grid-cols-3 gap-2">
            {THEMES.map((option) => {
              const active = mounted && theme === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setTheme(option.value)}
                  className={cn(
                    "flex flex-col items-center gap-2 border p-4 text-sm transition-colors",
                    active ? "border-signal-400 bg-signal-400/10 font-medium" : "hover:bg-muted",
                  )}
                >
                  <option.icon weight={active ? "fill" : "regular"} className="size-5" />
                  {option.label}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-heading text-sm">Connection</CardTitle>
          <CardDescription>The WhatsApp number and API behind this dashboard.</CardDescription>
        </CardHeader>
        <CardContent>
          <dl className="grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">Alterera API</dt>
              <dd className="mt-1 flex items-center gap-1.5">
                {error ? (
                  <span className="text-destructive">Unreachable: {error.message}</span>
                ) : me ? (
                  <>
                    <span className="size-2 rounded-full bg-signal-400" aria-hidden /> Connected
                  </>
                ) : (
                  "Checking…"
                )}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                Phone number ID
              </dt>
              <dd className="mt-1 font-mono">{phoneNumberId ?? "Shown after the first conversation"}</dd>
            </div>
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
