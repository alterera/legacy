import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Portfolio | Web Development & SaaS Projects | Alterera",
  description: "Explore our portfolio of successful web development and SaaS projects. See how we've helped businesses transform their digital presence with cutting-edge solutions.",
  metadataBase: new URL('https://alterera.com'),
  openGraph: {
    title: "Our Portfolio | Web Development & SaaS Projects | Alterera",
    description: "Explore our portfolio of successful web development and SaaS projects. See how we've helped businesses transform their digital presence with cutting-edge solutions.",
    url: "https://alterera.com/portfolio",
    siteName: "Alterera",
    images: [
      {
        url: "https://alterera.com/assets/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Alterera Portfolio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Portfolio | Web Development & SaaS Projects | Alterera",
    description: "Explore our portfolio of successful web development and SaaS projects. See how we've helped businesses transform their digital presence with cutting-edge solutions.",
    images: ["https://alterera.com/assets/images/og-image.jpg"],
  },
  alternates: {
    canonical: "/portfolio"
  }
}; 