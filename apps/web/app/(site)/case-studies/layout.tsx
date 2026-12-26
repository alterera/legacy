import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies | Alterera Networks",
  description:
    "How Alterera Networks plans, builds and launches software for schools, retailers, fintech and growing businesses.",
  openGraph: {
    title: "Case Studies | Alterera Networks",
    description:
      "How Alterera Networks plans, builds and launches software for schools, retailers, fintech and growing businesses.",
    url: "https://alterera.net/case-studies",
    siteName: "Alterera Networks",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://alterera.net/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Alterera Networks case studies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Case Studies | Alterera Networks",
    description:
      "How Alterera Networks plans, builds and launches software for schools, retailers, fintech and growing businesses.",
    images: ["https://alterera.net/opengraph-image"],
  },
  alternates: {
    canonical: "https://alterera.net/case-studies",
  },
};

export default function CaseStudiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
