"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Mail,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Icon3D } from "@/components/site/Icon3D";
import { SHOP_URL, companyLinks, contact, services } from "@/lib/site";

/** Wordmark: 3231 × 466 (≈ 6.93 : 1). */
const LOGO_W = 3231;
const LOGO_H = 466;

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<"services" | "company" | null>(null);
  const lastY = useRef(0);

  // Solid background after scrolling; hide on scroll down, show on scroll up.
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 8);
        if (y - lastY.current > 10 && y > 160) setHidden(true);
        else if (lastY.current - y > 10) setHidden(false);
        lastY.current = y;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu after navigating (adjusting state during render, not in an effect).
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const solid = scrolled;
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const itemBase =
    "inline-flex h-9 items-center gap-1 rounded-full px-3.5 text-[14px] font-medium transition-colors duration-200";
  const itemTone = solid
    ? "text-slate-600 hover:bg-slate-900/[0.05] hover:text-navy-950 data-[state=open]:bg-slate-900/[0.05] data-[state=open]:text-navy-950"
    : "text-white/80 hover:bg-white/10 hover:text-white data-[state=open]:bg-white/10 data-[state=open]:text-white";
  const activeTone = solid ? "text-navy-950" : "text-white";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[transform,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          solid
            ? "border-slate-200/70 bg-white/80 backdrop-blur-xl backdrop-saturate-150"
            : "border-white/[0.08] bg-navy-800/40 backdrop-blur-md",
          hidden && !mobileOpen ? "-translate-y-full" : "translate-y-0"
        )}
      >
        <nav aria-label="Main" className="container-page flex h-16 items-center gap-8">
          <Link href="/" aria-label="Alterera Networks home" className="shrink-0">
            <Image
              src={solid ? "/logo-black.svg" : "/logo-green.svg"}
              width={LOGO_W}
              height={LOGO_H}
              alt="Alterera"
              priority
              className="h-[18px] w-auto md:h-5"
            />
          </Link>

          {/* Desktop */}
          <NavigationMenu className="hidden lg:flex" delayDuration={80} viewport={false}>
            <NavigationMenuList className="gap-0.5 space-x-0">
              <NavigationMenuItem className="relative">
                <NavigationMenuTrigger
                  className={cn(itemBase, itemTone, "bg-transparent", pathname.startsWith("/services") && activeTone)}
                >
                  Services
                </NavigationMenuTrigger>
                <NavigationMenuContent className="!top-full mt-3 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_30px_80px_-24px_rgb(11_17_41/0.35),0_2px_6px_rgb(11_17_41/0.06)]">
                  <div className="grid w-[780px] grid-cols-[1fr_250px]">
                    <div className="p-3">
                      <p className="px-3 pb-2 pt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                        What we do
                      </p>
                      <ul className="grid grid-cols-2 gap-1">
                        {services.map((s) => (
                          <li key={s.href} className={s.title === "AI Solutions" ? "col-span-2" : undefined}>
                            <NavigationMenuLink asChild>
                              <Link
                                href={s.href}
                                className="group flex items-start gap-3.5 rounded-xl p-3 transition-colors hover:bg-slate-50 focus:bg-slate-50"
                              >
                                <Icon3D name={s.icon} size="md" />
                                <span className="pt-0.5">
                                  <span className="flex items-center gap-2 text-[14px] font-semibold text-navy-950">
                                    {s.title}
                                    {s.title === "AI Solutions" && (
                                      <span className="rounded-full bg-brand/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand-ink">
                                        New
                                      </span>
                                    )}
                                  </span>
                                  <span className="mt-0.5 block text-[13px] leading-snug text-slate-500">
                                    {s.short}
                                  </span>
                                </span>
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Featured panel */}
                    <div className="relative isolate m-2 flex flex-col justify-between overflow-hidden rounded-xl bg-navy-800 p-5 text-white">
                      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-70" />
                      <div aria-hidden="true" className="absolute -right-16 -top-16 -z-10 size-48 rounded-full bg-brand/40 blur-3xl" />
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-soft">
                          Case studies
                        </p>
                        <p className="mt-3 font-display text-lg font-semibold leading-snug">
                          See how we take products from idea to launch.
                        </p>
                      </div>
                      <div className="mt-8 flex flex-col gap-2">
                        <NavigationMenuLink asChild>
                          <Link
                            href="/case-studies"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-soft hover:text-white"
                          >
                            Read case studies <ArrowRight className="size-4" aria-hidden="true" />
                          </Link>
                        </NavigationMenuLink>
                        <NavigationMenuLink asChild>
                          <Link
                            href="/get-quote"
                            className="inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-white"
                          >
                            Get a free estimate <ArrowRight className="size-4" aria-hidden="true" />
                          </Link>
                        </NavigationMenuLink>
                      </div>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem className="relative">
                <NavigationMenuLink asChild>
                  <Link
                    href="/case-studies"
                    aria-current={isActive("/case-studies") ? "page" : undefined}
                    className={cn(itemBase, itemTone, isActive("/case-studies") && activeTone)}
                  >
                    Case studies
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem className="relative">
                <NavigationMenuTrigger className={cn(itemBase, itemTone, "bg-transparent")}>
                  Company
                </NavigationMenuTrigger>
                <NavigationMenuContent className="!top-full mt-3 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_30px_80px_-24px_rgb(11_17_41/0.35),0_2px_6px_rgb(11_17_41/0.06)]">
                  <ul className="flex w-[340px] flex-col gap-1 p-3">
                    {companyLinks.map((c) => (
                      <li key={c.href}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={c.href}
                            className="group flex items-center gap-3.5 rounded-xl p-2.5 transition-colors hover:bg-slate-50 focus:bg-slate-50"
                          >
                            <Icon3D name={c.icon} size="sm" />
                            <span>
                              <span className="block text-[14px] font-semibold text-navy-950">{c.title}</span>
                              <span className="block text-[13px] text-slate-500">{c.short}</span>
                            </span>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem className="relative">
                <NavigationMenuLink asChild>
                  <a href={SHOP_URL} className={cn(itemBase, itemTone)}>
                    Shop
                    <ArrowUpRight className="size-3.5 opacity-70" aria-hidden="true" />
                  </a>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <div className="ml-auto flex items-center gap-2">
            <a
              href={contact.phoneHref}
              className={cn(
                "hidden items-center gap-2 rounded-full px-3 py-2 text-[13px] font-medium transition-colors xl:inline-flex",
                solid ? "text-slate-600 hover:text-navy-950" : "text-white/75 hover:text-white"
              )}
            >
              <Phone className="size-3.5" aria-hidden="true" />
              {contact.phone}
            </a>
            <Link
              href="/get-quote"
              className="group hidden min-h-10 items-center gap-1.5 rounded-full bg-brand pl-4 pr-3.5 text-[14px] font-semibold text-navy-950 shadow-[0_6px_18px_-8px_rgb(68_217_117/0.7)] transition-colors hover:bg-brand-hover sm:inline-flex"
            >
              Start a project
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className={cn(
                "grid size-11 place-items-center rounded-full transition-colors lg:hidden",
                solid ? "text-navy-950 hover:bg-slate-100" : "text-white hover:bg-white/10"
              )}
            >
              <Menu className="size-6" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile (outside <header>: its transform would trap position:fixed) */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={cn(
          "fixed inset-0 z-[60] flex flex-col bg-white transition-[opacity,visibility] duration-200 lg:hidden",
          mobileOpen ? "visible opacity-100" : "invisible opacity-0"
        )}
      >
        <div className="container-page flex h-16 shrink-0 items-center justify-between border-b border-slate-100">
          <Link href="/" aria-label="Alterera Networks home">
            <Image src="/logo-black.svg" width={LOGO_W} height={LOGO_H} alt="Alterera" className="h-[18px] w-auto" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="grid size-11 place-items-center rounded-full text-navy-950 hover:bg-slate-100"
          >
            <X className="size-6" aria-hidden="true" />
          </button>
        </div>

        <div className="container-page flex flex-1 flex-col overflow-y-auto py-2">
          {(
            [
              { key: "services", title: "Services", items: services },
              { key: "company", title: "Company", items: companyLinks },
            ] as const
          ).map((group) => (
            <div key={group.key} className="border-b border-slate-100">
              <button
                type="button"
                onClick={() => setMobileSection((v) => (v === group.key ? null : group.key))}
                aria-expanded={mobileSection === group.key}
                className="flex min-h-14 w-full items-center justify-between text-[17px] font-medium text-navy-950"
              >
                {group.title}
                <ChevronDown
                  aria-hidden="true"
                  className={cn("size-5 text-slate-400 transition-transform", mobileSection === group.key && "rotate-180")}
                />
              </button>
              {mobileSection === group.key && (
                <ul className="flex flex-col gap-1 pb-3">
                  {group.items.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} className="group flex items-center gap-3 rounded-xl p-2 hover:bg-slate-50">
                        <Icon3D name={s.icon} size="sm" />
                        <span>
                          <span className="block text-[15px] font-semibold text-navy-950">{s.title}</span>
                          <span className="block text-[13px] text-slate-500">{s.short}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <Link
            href="/case-studies"
            className="flex min-h-14 items-center border-b border-slate-100 text-[17px] font-medium text-navy-950"
          >
            Case studies
          </Link>
          <a
            href={SHOP_URL}
            className="flex min-h-14 items-center justify-between border-b border-slate-100 text-[17px] font-medium text-navy-950"
          >
            <span className="inline-flex items-center gap-3">
              <Icon3D name="shopping-bags" size="sm" interactive={false} />
              Shop
            </span>
            <ArrowUpRight className="size-5 text-slate-400" aria-hidden="true" />
          </a>

          <div className="mt-auto flex flex-col gap-3 pt-8 pb-4">
            <Link
              href="/get-quote"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand text-base font-semibold text-navy-950 hover:bg-brand-hover"
            >
              Start a project <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <div className="flex justify-center gap-6 text-sm text-slate-500">
              <a href={contact.phoneHref} className="inline-flex items-center gap-1.5 hover:text-navy-950">
                <Phone className="size-4" aria-hidden="true" /> Call us
              </a>
              <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-1.5 hover:text-navy-950">
                <Mail className="size-4" aria-hidden="true" /> {contact.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
