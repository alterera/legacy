import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Alterera Networks",
  description:
    "Learn about Alterera Networks — a software enterprise delivering personalized web, app, and SaaS solutions across North East India.",
  openGraph: {
    title: "About Us | Alterera Networks",
    description:
      "Learn about Alterera Networks — a software enterprise delivering personalized web, app, and SaaS solutions across North East India.",
    url: "https://alterera.net/about",
    siteName: "Alterera Networks",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Alterera Networks",
    description:
      "Learn about Alterera Networks — a software enterprise delivering personalized solutions.",
  },
  alternates: {
    canonical: "https://alterera.net/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
