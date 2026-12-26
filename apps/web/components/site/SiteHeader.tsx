"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ThemeToggle } from "@/components/theme/theme";
import { gsap, prefersReducedMotion } from "@/components/motion/gsap";
import { SHOP_URL, contact, services } from "@/lib/site";
import { serviceIcons } from "@/lib/icons";
import { cn } from "@/lib/utils";
import { ctaClass } from "./CtaLink";

const links = [
  { title: "Work", href: "/case-studies" },
  { title: "Products", href: "/products" },
  { title: "About", href: "/about" },
  { title: "Blog", href: "/blogs" },
];

/**
 * Site header. Clear over the page at the top; a blurred bar with a hairline
 * once you scroll. Hides on scroll down and returns on scroll up.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);
  const servicesRef = useRef<HTMLLIElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimer = useRef<number>(undefined);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 8);
        if (y - lastY.current > 8 && y > 200) setHidden(true);
        else if (lastY.current - y > 8) setHidden(false);
        lastY.current = y;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus after navigating (adjusting state during render, not in an effect).
  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setMenuOpen(false);
    setServicesOpen(false);
  }

  // Services dropdown: close on Escape or a click outside.
  useEffect(() => {
    if (!servicesOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setServicesOpen(false);
    const onClick = (e: MouseEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setServicesOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onClick);
    };
  }, [servicesOpen]);

  // Mobile menu on <dialog>: focus trap and Esc for free; links stagger in with GSAP.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (menuOpen && !dialog.open) {
      dialog.showModal();
      if (!prefersReducedMotion()) {
        gsap.from(dialog.querySelectorAll("[data-menu-item]"), {
          y: 24,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.04,
          ease: "expo.out",
          clearProps: "all",
        });
      }
    }
    if (!menuOpen && dialog.open) dialog.close();
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const hoverOpen = () => {
    window.clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const hoverClose = () => {
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 120);
  };

  const navLink = "relative inline-flex h-9 items-center rounded-full px-3.5 text-sm transition-colors";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-300 ease-out-quart",
          "border-b pt-[env(safe-area-inset-top)]",
          scrolled ? "border-border bg-bg/80 backdrop-blur-xl backdrop-saturate-150" : "border-transparent",
          hidden && !servicesOpen && "-translate-y-full",
        )}
      >
        <div className="container-page flex h-16 items-center gap-4">
          <Link href="/" aria-label="Alterera home" className="rounded-lg">
            <Logo wordClassName="h-[13px]" />
          </Link>

          <nav aria-label="Main" className="ml-6 hidden lg:block">
            <ul className="flex items-center gap-0.5">
              <li ref={servicesRef} className="relative" onMouseEnter={hoverOpen} onMouseLeave={hoverClose}>
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-controls="services-menu"
                  onClick={() => setServicesOpen((o) => !o)}
                  className={cn(
                    navLink,
                    "gap-1",
                    servicesOpen || isActive("/services") ? "text-fg" : "text-fg-muted hover:text-fg",
                  )}
                >
                  Services
                  <ChevronDown
                    aria-hidden="true"
                    className={cn("size-3.5 transition-transform duration-200", servicesOpen && "rotate-180")}
                  />
                </button>
                <div
                  id="services-menu"
                  hidden={!servicesOpen}
                  className="absolute left-0 top-full w-[560px] pt-3 motion-safe:animate-fade-up"
                >
                  <div className="card grid grid-cols-2 gap-1 p-2 shadow-[0_24px_60px_-24px_rgb(0_0_0/0.4)]">
                    {services.map((s) => {
                      const Icon = serviceIcons[s.href];
                      return (
                        <Link
                          key={s.href}
                          href={s.href}
                          className="group flex gap-3 rounded-xl p-3 transition-colors hover:bg-muted"
                        >
                          <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-bg text-fg transition-colors group-hover:border-brand/40 group-hover:text-brand-text">
                            {Icon && <Icon aria-hidden="true" className="size-[18px]" />}
                          </span>
                          <span>
                            <span className="block text-sm font-medium text-fg">{s.title}</span>
                            <span className="mt-0.5 block text-[13px] leading-snug text-fg-subtle">{s.short}</span>
                          </span>
                        </Link>
                      );
                    })}
                    <a
                      href={SHOP_URL}
                      className="group flex items-center justify-between gap-3 rounded-xl p-3 text-sm text-fg-muted transition-colors hover:bg-muted hover:text-fg"
                    >
                      Visit the shop
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </a>
                  </div>
                </div>
              </li>
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={cn(navLink, isActive(l.href) ? "text-fg" : "text-fg-muted hover:text-fg")}
                  >
                    {l.title}
                    {isActive(l.href) && (
                      <span aria-hidden="true" className="absolute inset-x-3.5 -bottom-[13px] h-px bg-fg" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-1.5">
            <ThemeToggle />
            <Link href="/contact" className={cn(ctaClass("ghost", "sm"), "hidden md:inline-flex")}>
              Contact
            </Link>
            <Link href="/get-quote" className={cn(ctaClass("primary", "sm"), "hidden sm:inline-flex")}>
              Start a project
            </Link>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="grid size-10 place-items-center rounded-full text-fg transition-colors hover:bg-muted lg:hidden"
            >
              <Menu aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <dialog ref={dialogRef} aria-label="Menu" onClose={() => setMenuOpen(false)} className="sheet lg:hidden">
        <div className="flex h-full flex-col overflow-y-auto pb-[max(env(safe-area-inset-bottom),20px)] pt-[env(safe-area-inset-top)]">
          <div className="container-page flex h-16 shrink-0 items-center justify-between">
            <Logo wordClassName="h-[13px]" />
            <div className="flex items-center gap-1">
              <ThemeToggle />
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="grid size-10 place-items-center rounded-full text-fg hover:bg-muted"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
          </div>

          <nav aria-label="Mobile" className="container-page mt-6 flex-1">
            <p data-menu-item className="label-mono text-fg-subtle">
              Services
            </p>
            <ul className="mt-3 grid gap-1">
              {services.map((s) => {
                const Icon = serviceIcons[s.href];
                return (
                  <li key={s.href} data-menu-item>
                    <Link href={s.href} className="flex min-h-12 items-center gap-3 rounded-xl text-lg text-fg">
                      {Icon && <Icon aria-hidden="true" className="size-5 text-fg-subtle" />}
                      {s.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <ul className="mt-8 grid gap-1 border-t border-border pt-6">
              {[...links, { title: "Contact", href: "/contact" }].map((l) => (
                <li key={l.href} data-menu-item>
                  <Link
                    href={l.href}
                    className="flex min-h-14 items-center text-3xl font-semibold tracking-tight text-fg"
                  >
                    {l.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div data-menu-item className="container-page mt-8 flex flex-col gap-3">
            <Link href="/get-quote" className={ctaClass("primary", "lg", "w-full")}>
              Start a project
            </Link>
            <a href={`mailto:${contact.email}`} className="text-center text-sm text-fg-muted">
              {contact.email}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
