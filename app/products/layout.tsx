import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Our Products | Alterera Networks",
    description: "Explore our portfolio of successful products at Alterera Networks. From web development to app solutions, discover how we've helped clients achieve their goals.",
    openGraph: {
      title: "Our Products | Alterera Networks",
      description: "Explore our portfolio of successful projects at Alterera Networks. From web development to app solutions, discover how we've helped clients achieve their goals.",
      url: "https://alterera.net/portfolio",
      siteName: "Alterera Networks",
      type: "website",
      locale: "en_US",
      images: [
        {
          url: "https://alterera.net/assets/og.png",
          width: 1200,
          height: 630,
          alt: "Alterera Networks Marketplace"
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: "Our Products | Alterera Networks",
      description: "Explore our portfolio of successful products at Alterera Networks. From web development to app solutions, discover how we've helped clients achieve their goals.",
      images: ["https://alterera.net/assets/og.png"]
    },
    alternates: {
      canonical: "https://alterera.com/portfolio"
    }
  };
  

export default function GetQuoteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      {children} 
    </div>
  );
}
