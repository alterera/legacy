import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Portfolio | SaaS | Web & Applications | DevOps | Alterera Networks",
  description: "Explore our portfolio of successful web development and SaaS projects. See how we've helped businesses transform their digital presence with cutting-edge solutions.",
  metadataBase: new URL('https://alterera.net'),
  openGraph: {
    title: "Our Portfolio | Web Development & SaaS Projects | Alterera",
    description: "Explore our portfolio of successful web development and SaaS projects. See how we've helped businesses transform their digital presence with cutting-edge solutions.",
    url: "https://alterera.net/portfolio",
    siteName: "Alterera Networks",
    images: [
      {
        url: "https://alterera.net/og.png",
        width: 1200,
        height: 630,
        alt: "Alterera Networks Portfolio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Portfolio | SaaS | Web & Applications | DevOps | Alterera Networks",
    description: "Explore our portfolio of successful web development and SaaS projects. See how we've helped businesses transform their digital presence with cutting-edge solutions.",
    images: ["https://alterera.net/og.png"],
  },
  alternates: {
    canonical: "/portfolio"
  }
}; 