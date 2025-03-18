import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Navbar";
import Footer from "@/components/Footer";
import NextTopLoader from 'nextjs-toploader';
import Script from "next/script";

const poppins = Poppins({
  variable: "--font-outfit",
  subsets: ['latin'],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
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
      <body
        className={`${poppins.className} antialiased`}
      >
        <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r121/three.min.js"
        strategy="beforeInteractive"
      />
        <NextTopLoader />
        <Nav />

        {children}
      <Footer/>
      </body>
    </html>
  );
}
