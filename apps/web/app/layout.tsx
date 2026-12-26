import Script from "next/script";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import NextTopLoader from "nextjs-toploader";
import { Geist, Geist_Mono } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { ThemedToaster } from "@/components/theme/theme";
import MetaPixel from "@/components/MetaPixel";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

const description =
  "Alterera Networks designs, builds and runs SaaS platforms, web and mobile apps, AI and cloud infrastructure for growing businesses, from Guwahati, India.";

export const metadata: Metadata = {
  metadataBase: new URL("https://alterera.net"),
  title: "Alterera Networks | A Software Enterprise",
  description,
  openGraph: {
    title: "Alterera Networks | A Software Enterprise",
    description,
    url: "https://alterera.net",
    siteName: "Alterera Networks",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alterera Networks | A Software Enterprise",
    description,
  },
  alternates: { canonical: "https://alterera.net" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  viewportFit: "cover",
  // On phones the keyboard resizes the layout, so the chat composer stays visible.
  interactiveWidget: "resizes-content",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Alterera Networks",
  url: "https://alterera.net",
  logo: "https://alterera.net/icon.svg",
  description,
  sameAs: [],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Alterera Networks",
  url: "https://alterera.net",
};

/**
 * Runs before first paint: picks the theme (saved choice, else the system's)
 * and marks that JS is available, so nothing flashes the wrong colours.
 */
const themeScript = `(function(){try{var d=document.documentElement,t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}d.classList.toggle("dark",t==="dark");d.classList.add("js")}catch(e){}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <meta name="facebook-domain-verification" content="oakz53wo7omluah2anslt3n27cmsyn" />
        <Script strategy="afterInteractive" src="https://www.googletagmanager.com/gtag/js?id=G-1T09CC5G1X" />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-1T09CC5G1X');`,
          }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-inverse focus:px-4 focus:py-2 focus:text-inverse-fg"
        >
          Skip to content
        </a>
        <NextTopLoader color="#e0282e" showSpinner={false} height={2} />
        <MetaPixel />
        {children}
        <SpeedInsights />
        <Analytics />
        <ThemedToaster />
      </body>
    </html>
  );
}
