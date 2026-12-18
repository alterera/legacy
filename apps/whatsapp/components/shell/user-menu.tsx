"use client";

import Link from "next/link";
import { useTransition } from "react";
import { CaretUpDownIcon, GearSixIcon, SignOutIcon } from "@phosphor-icons/react";
import { logout } from "@/app/actions/auth";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { useMe } from "@/lib/client/queries";
import { initials, staffName } from "@/lib/format";

export function roleLabel(roles: string[] | undefined): string {
  if (!roles?.length) return "";
  const top = ["super_admin", "admin", "operator", "viewer"].find((role) => roles.includes(role));
  return (top ?? roles[0]).replace("_", " ");
}

export function UserMenu() {
  const { data: me, isLoading } = useMe();
  const [pending, startTransition] = useTransition();

  if (isLoading || !me) {
    return (
      <div className="flex items-center gap-2 p-2">
        <Skeleton className="size-8 bg-sidebar-accent" />
        <Skeleton className="h-4 flex-1 bg-sidebar-accent group-data-[collapsible=icon]:hidden" />
      </div>
    );
  }

  const name = staffName(me);

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton size="lg" className="h-12 data-popup-open:bg-sidebar-accent" />
            }
          >
            <Avatar className="size-8 rounded-none">
              <AvatarFallback className="rounded-none bg-signal-400 font-mono text-xs font-semibold text-navy-800">
                {initials(name)}
              </AvatarFallback>
            </Avatar>
            <div className="grid flex-1 text-left leading-tight">
              <span className="truncate text-sm font-medium text-white">{name}</span>
              <span className="truncate font-mono text-[11px] text-sidebar-foreground/70 capitalize">
                {roleLabel(me.roles)}
              </span>
            </div>
            <CaretUpDownIcon className="ml-auto size-4 opacity-60" />
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start" className="w-60">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="space-y-0.5">
                <p className="truncate text-sm font-medium text-foreground">{name}</p>
                <p className="truncate text-xs font-normal">{me.email}</p>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem render={<Link href="/settings" />}>
              <GearSixIcon /> Settings
            </DropdownMenuItem>
            <DropdownMenuItem
              variant="destructive"
              disabled={pending}
              onClick={() => startTransition(() => logout())}
            >
              <SignOutIcon /> {pending ? "Signing out…" : "Sign out"}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
