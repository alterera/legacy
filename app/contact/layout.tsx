import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Alterera Networks",
  description:
    "Get in touch with Alterera Networks for web development, app development, and IT services in North East India.",
  openGraph: {
    title: "Contact Us | Alterera Networks",
    description:
      "Get in touch with Alterera Networks for web development, app development, and IT services in North East India.",
    url: "https://alterera.net/contact",
    siteName: "Alterera Networks",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Alterera Networks",
    description: "Get in touch with Alterera Networks.",
  },
  alternates: {
    canonical: "https://alterera.net/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
