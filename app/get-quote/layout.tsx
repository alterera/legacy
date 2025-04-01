import { Metadata } from "next";
import GetQuotePage from "./page";

export const metadata: Metadata = {
  title: "Get a Quote | Alterera Networks",
  description: "Get a customized quote for your software development project. Choose from our range of services including web development, app development, and IT services. Get started with Alterera Networks today.",
  openGraph: {
    title: "Get a Quote | Alterera Networks",
    description: "Get a customized quote for your software development project. Choose from our range of services including web development, app development, and IT services. Get started with Alterera Networks today.",
    url: "https://alterera.com/get-quote",
    siteName: "Alterera Networks",
    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: "Get a Quote | Alterera Networks",
    description: "Get a customized quote for your software development project. Choose from our range of services and get started today.",
  },
  alternates: {
    canonical: "https://alterera.com/get-quote"
  }
};

export default function GetQuoteLayout() {
  return <GetQuotePage />;
} 