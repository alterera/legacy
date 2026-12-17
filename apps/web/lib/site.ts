/**
 * Company facts and navigation used across the site.
 * Edit here instead of in components.
 */
import type { Icon3DName } from "@/components/site/Icon3D";

/** Year Alterera started delivering client work. Used for "X+ years". */
export const FOUNDED_YEAR = 2023;
export const yearsInBusiness = () =>
  Math.max(1, new Date().getFullYear() - FOUNDED_YEAR);

/** Product store (to be built). Override with NEXT_PUBLIC_SHOP_URL. */
export const SHOP_URL =
  process.env.NEXT_PUBLIC_SHOP_URL ?? "https://shop.alterera.net";

export const contact = {
  email: "hello@alterera.net",
  phone: "+91 990 651 4212",
  phoneHref: "tel:+919906514212",
  addressLines: ["2nd Floor, Orion Towers, GS Road", "Guwahati, Assam 781005, India"],
};

export interface ServiceLink {
  title: string;
  short: string;
  href: string;
  icon: Icon3DName;
}

export const services: ServiceLink[] = [
  {
    title: "AI Solutions",
    short: "AI assistants, automation and insights built on your data.",
    href: "/services/ai-solutions",
    icon: "robot",
  },
  {
    title: "SaaS Development",
    short: "Scalable, multi-tenant platforms built to grow with you.",
    href: "/services/saas-development",
    icon: "laptop",
  },
  {
    title: "Web Development",
    short: "Fast, dynamic websites with full control in your hands.",
    href: "/services/web-development",
    icon: "globe",
  },
  {
    title: "App Development",
    short: "High-performance, cross-platform mobile apps.",
    href: "/services/app-development",
    icon: "mobile",
  },
  {
    title: "DevOps & Cloud",
    short: "Secure CI/CD, infrastructure and cloud operations.",
    href: "/services/devops-solutions",
    icon: "cloud",
  },
];

export const companyLinks = [
  { title: "About us", short: "Our team, mission and how we work.", href: "/about", icon: "office" as Icon3DName },
  { title: "Blog", short: "Engineering notes and product thinking.", href: "/blogs", icon: "memo" as Icon3DName },
  { title: "Contact", short: "Talk to us about your project.", href: "/contact", icon: "envelope" as Icon3DName },
];

/** Plain top-level links (used by the footer and mobile menu). */
export const navLinks = [
  { title: "Case studies", href: "/case-studies" },
  { title: "About", href: "/about" },
  { title: "Blog", href: "/blogs" },
  { title: "Contact", href: "/contact" },
] as const;

export const socialLinks = [
  { name: "LinkedIn", url: "https://linkedin.com/company/Alterera" },
  { name: "Instagram", url: "https://instagram.com/alterera_net" },
  { name: "Facebook", url: "https://facebook.com/alterera.net" },
  { name: "GitHub", url: "https://github.com/alterera" },
  { name: "WhatsApp", url: "https://wa.me/919906514212" },
] as const;
