/**
 * Company facts and navigation used across the site.
 * Edit here instead of in components.
 */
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
}

export const services: ServiceLink[] = [
  {
    title: "AI Solutions",
    short: "AI assistants, automation and insights built on your data.",
    href: "/services/ai-solutions",
  },
  {
    title: "SaaS Development",
    short: "Scalable, multi-tenant platforms built to grow with you.",
    href: "/services/saas-development",
  },
  {
    title: "Web Development",
    short: "Fast, dynamic websites with full control in your hands.",
    href: "/services/web-development",
  },
  {
    title: "App Development",
    short: "High-performance, cross-platform mobile apps.",
    href: "/services/app-development",
  },
  {
    title: "DevOps & Cloud",
    short: "Secure CI/CD, infrastructure and cloud operations.",
    href: "/services/devops-solutions",
  },
];

export const socialLinks = [
  { name: "LinkedIn", url: "https://linkedin.com/company/Alterera" },
  { name: "Instagram", url: "https://instagram.com/alterera_net" },
  { name: "Facebook", url: "https://facebook.com/alterera.net" },
  { name: "GitHub", url: "https://github.com/alterera" },
  { name: "WhatsApp", url: "https://wa.me/919906514212" },
] as const;

/** Key numbers. Shared by the stats band and the chat homepage. */
export const stats = [
  { value: 12, suffix: "+", label: "SaaS platforms launched" },
  { value: 8, suffix: "+", label: "Enterprise systems delivered" },
  { value: 32, suffix: "+", label: "Websites and web apps built" },
  { value: 5, suffix: "", label: "Industries served" },
];

/** Real client quotes. Shared by the testimonials section and the chat homepage. */
export const testimonials = [
  {
    name: "Nipun Gupta",
    role: "Director, St. Vivekanand School",
    image: "/assets/testimonials/nipun.webp",
    quote:
      "Working with Alterera is smooth and productive. They did really well with our last two projects, which is why we are giving them our next project too.",
  },
  {
    name: "Chandan Baruah",
    role: "CEO & Founder, RentnGo",
    image: "/assets/testimonials/chandan.png",
    quote:
      "It's been 2 years with Alterera, and they consistently give us better results. Their innovation in design, content, and lead generation sets them apart.",
  },
  {
    name: "Karimul Islam",
    role: "Founder, Al Haq Education",
    image: "/assets/testimonials/karimul.png",
    quote:
      "Collaborating with Alterera, we are also getting new, innovative ideas that we could implement from our side to improve our business.",
  },
];
