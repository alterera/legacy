"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChatCircleDotsIcon,
  FileTextIcon,
  GearSixIcon,
  SquaresFourIcon,
} from "@phosphor-icons/react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { useStats } from "@/lib/client/queries";
import { UserMenu } from "./user-menu";

const nav = [
  { href: "/", label: "Dashboard", icon: SquaresFourIcon },
  { href: "/inbox", label: "Inbox", icon: ChatCircleDotsIcon, badge: "unread" as const },
  { href: "/templates", label: "Templates", icon: FileTextIcon },
  { href: "/settings", label: "Settings", icon: GearSixIcon },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { data: stats } = useStats();
  const unread = stats?.conversations.unread ?? 0;

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="px-3 pt-4 pb-2">
        <Link href="/" className="flex h-9 items-center gap-2.5 overflow-hidden">
          <Image
            src="/brand/fav.png"
            alt=""
            width={28}
            height={28}
            className="size-7 shrink-0"
            priority
          />
          <div className="flex min-w-0 flex-col group-data-[collapsible=icon]:hidden">
            <Image
              src="/brand/logo-green.svg"
              alt="Alterera"
              width={111}
              height={16}
              className="h-4 w-[111px] max-w-none"
              priority
            />
            <span className="mt-1 font-mono text-[10px] tracking-[0.18em] text-sidebar-foreground/70 uppercase">
              WhatsApp Manager
            </span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="font-mono tracking-wider text-sidebar-foreground/50 uppercase">
            Workspace
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {nav.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      isActive={active}
                      tooltip={item.label}
                      size="lg"
                      className="h-10 text-sm data-active:bg-sidebar-primary data-active:font-semibold data-active:text-sidebar-primary-foreground data-active:hover:bg-sidebar-primary/90"
                      render={<Link href={item.href} />}
                    >
                      <item.icon weight={active ? "fill" : "regular"} className="size-5" />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                    {item.badge && unread > 0 && (
                      <SidebarMenuBadge
                        className={
                          active
                            ? "font-mono text-sidebar-primary-foreground"
                            : "bg-sidebar-primary font-mono text-sidebar-primary-foreground"
                        }
                      >
                        {unread > 99 ? "99+" : unread}
                      </SidebarMenuBadge>
                    )}
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-2">
        <UserMenu />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
