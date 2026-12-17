import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get a Quote | Alterera Networks",
  description:
    "Get a customized quote for your software development project with Alterera Networks.",
  openGraph: {
    title: "Get a Quote | Alterera Networks",
    description:
      "Get a customized quote for your software development project with Alterera Networks.",
    url: "https://alterera.net/get-quote",
    siteName: "Alterera Networks",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Get a Quote | Alterera Networks",
    description: "Get a customized quote for your software development project.",
  },
  alternates: {
    canonical: "https://alterera.net/get-quote",
  },
};

export default function GetQuoteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
