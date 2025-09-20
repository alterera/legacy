
import Script from "next/script";
import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/Navbar";
import Footer from "@/components/Footer";
import NextTopLoader from "nextjs-toploader";
import localFont from "next/font/local";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "sonner";
import MetaPixel from '@/components/MetaPixel'

const myFont = localFont({
  src: [
    {
      path: "../public/fonts/Extralight.woff",
      weight: "100",
      style: "extrathin",
    },
    { path: "../public/fonts/Light.woff", weight: "200", style: "thin" },
    { path: "../public/fonts/Regular.woff", weight: "400", style: "normal" },
    { path: "../public/fonts/Medium.woff", weight: "500", style: "medium" },
    { path: "../public/fonts/Semibold.woff", weight: "600", style: "semibold" },
    { path: "../public/fonts/Bold.woff", weight: "700", style: "bold" },
  ],
  variable: "--font-custom",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alterera.net"), // ✅ Ensures absolute paths
  title: "Alterera Networks | A Software Enterprise",
  description: "Alterera Networks is #1 Software Enterprise in North East.",
  icons: { icon: "/fav.png" }, // ✅ No need for full URL if in /public
  openGraph: {
    title: "Alterera Networks | A Software Enterprise",
    description:
      "Providing top-notch software solutions in the North East region.",
    url: "https://alterera.net",
    siteName: "Alterera Networks",
    images: [
      {
        url: "/og.png", // ✅ Uses `metadataBase` to resolve full URL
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
    images: ["/og.png"], // ✅ Uses `metadataBase` to resolve full URL
  },
  alternates: {
    canonical: "https://alterera.net",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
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
      <body className={`${myFont.className}`}>
        <NextTopLoader />
        <Nav />
        <MetaPixel />
        {children}
        <SpeedInsights />
        <Analytics />
        <Footer />
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}
