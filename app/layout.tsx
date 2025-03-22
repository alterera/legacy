import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/Navbar";
import Footer from "@/components/Footer";
import NextTopLoader from 'nextjs-toploader';
import localFont from 'next/font/local';
import { SpeedInsights } from '@vercel/speed-insights/next';


const myFont = localFont({
  src: [
    {
      path: '../public/fonts/Extralight.woff',
      weight: '100',
      style: 'extrathin',
    },
    {
      path: '../public/fonts/Light.woff',
      weight: '200',
      style: 'thin',
    },
    {
      path: '../public/fonts/Regular.woff',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/Medium.woff',
      weight: '500',
      style: 'medium',
    },
    {
      path: '../public/fonts/Semibold.woff',
      weight: '600',
      style: 'semibold',
    },
    {
      path: '../public/fonts/Bold.woff',
      weight: '700',
      style: 'bold',
    },
  ],
  variable: '--font-custom', // Use this in Tailwind or CSS
  display: 'swap'
});

export const metadata: Metadata = {
  title: "Alterera Networks | A Software Enterprise",
  description: "Alterera Networks is #1 Software Enterprise in North East.",
  icons: {
    icon: "/fav.png",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${myFont.className}`}>
        <NextTopLoader />
        <Nav />
        {children}
        <SpeedInsights />
        <Footer/>
      </body>
    </html>
  );
}
