import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blogs | Alterera Networks",
  description: "Stay updated with the latest trends, insights, and best practices in technology and digital innovation from Alterera Networks.",
  openGraph: {
    title: "Blogs | Alterera Networks",
    description: "Stay updated with the latest trends, insights, and best practices in technology and digital innovation from Alterera Networks.",
    url: "https://alterera.net/blogs",
    siteName: "Alterera Networks",
    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: "Blogs | Alterera Networks",
    description: "Stay updated with the latest trends, insights, and best practices in technology and digital innovation.",
  },
  alternates: {
    canonical: "https://alterera.net/blogs"
  }
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
} 