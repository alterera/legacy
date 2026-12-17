
import Script from "next/script";
import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/Navbar";
import Footer from "@/components/Footer";
import NextTopLoader from "nextjs-toploader";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "sonner";
import MetaPixel from '@/components/MetaPixel'

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const heading = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alterera.net"),
  title: "Alterera Networks | A Software Enterprise",
  description:
    "Alterera Networks builds SaaS platforms, web and mobile apps, and cloud infrastructure for growing businesses, from Guwahati, India.",
  icons: { icon: "/fav.png" },
  openGraph: {
    title: "Alterera Networks | A Software Enterprise",
    description:
      "Providing top-notch software solutions in the North East region.",
    url: "https://alterera.net",
    siteName: "Alterera Networks",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Alterera Networks Open Graph Image",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alterera Networks | A Software Enterprise",
    description:
      "Providing top-notch software solutions in the North East region.",
    images: ["/og.png"],
  },
  alternates: {
    canonical: "https://alterera.net",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Alterera Networks",
  url: "https://alterera.net",
  logo: "https://alterera.net/logo-black.svg",
  description:
    "Alterera Networks is a software enterprise providing web, app, and SaaS solutions in North East India.",
  sameAs: [],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Alterera Networks",
  url: "https://alterera.net",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${body.variable} ${heading.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd),
          }}
        />
        <meta
          name="facebook-domain-verification"
          content="oakz53wo7omluah2anslt3n27cmsyn"
        />
        {/* Google Analytics */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-1T09CC5G1X"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-1T09CC5G1X');
            `,
          }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-navy-800"
        >
          Skip to content
        </a>
        <NextTopLoader color="#44d975" showSpinner={false} />
        <Nav />
        <MetaPixel />
        {children}
        <Footer />
        <SpeedInsights />
        <Analytics />
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}
