import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Products | Alterera Networks",
  description:
    "Explore our marketplace of SaaS and EdTech products at Alterera Networks.",
  openGraph: {
    title: "Our Products | Alterera Networks",
    description:
      "Explore our marketplace of SaaS and EdTech products at Alterera Networks.",
    url: "https://alterera.net/products",
    siteName: "Alterera Networks",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://alterera.net/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Alterera Networks Marketplace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Products | Alterera Networks",
    description:
      "Explore our marketplace of SaaS and EdTech products at Alterera Networks.",
    images: ["https://alterera.net/opengraph-image"],
  },
  alternates: {
    canonical: "https://alterera.net/products",
  },
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
