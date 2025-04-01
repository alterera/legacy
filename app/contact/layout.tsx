import { Metadata } from "next";
import ContactPage from "./page";

export const metadata: Metadata = {
  title: "Contact Us | Alterera Networks",
  description: "Get in touch with Alterera Networks. We're here to help with your software development needs. Contact us for web development, app development, and IT services in North East India.",
  openGraph: {
    title: "Contact Us | Alterera Networks",
    description: "Get in touch with Alterera Networks. We're here to help with your software development needs. Contact us for web development, app development, and IT services in North East India.",
    url: "https://alterera.com/contact",
    siteName: "Alterera Networks",
    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Alterera Networks",
    description: "Get in touch with Alterera Networks. We're here to help with your software development needs.",
  },
  alternates: {
    canonical: "https://alterera.com/contact"
  }
};

export default function ContactLayout() {
  return <ContactPage />;
} 