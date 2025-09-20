'use client'
import Head from "next/head";
import About from "@/components/About";
import Collab from "@/components/Collab";
import Hero from "@/components/Hero";
import Industries from "@/components/Industries";
import Services from "@/components/Services";
import Statics from "@/components/Statics";
import Testimonials from "@/components/Testimonials";
// import { FloatingWhatsApp } from 'react-floating-whatsapp'

export default function Home() {
  return (
    <>
      <Head>
        {/* Basic Meta Tags */}
        <title>Alterera Networks | A Software Enterprise</title>
        <meta name="description" content="Welcome to Alterera Networks. We offer top-notch services and solutions for your business needs." />
        <meta name="keywords" content="web development, app development, it service, digital service, website, android app, mobile app, alterera, it service guwahati, it service assam" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta charSet="UTF-8" />

        {/* Open Graph Tags (for social media previews) */}
        <meta property="og:title" content="Alterera Networks | A Software Enterprise" />
        <meta property="og:description" content="Discover our services and industries we work with." />
        <meta property="og:image" content="https://alterera.net/og.png" />
        <meta property="og:url" content="https://alterera.net" />
        <meta property="og:type" content="website" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Alterera Networks | A Software Enterprise" />
        <meta name="twitter:description" content="Learn more about our services and industries." />
        <meta name="twitter:image" content="https://alterera.net/og.png" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://alterera.net" />
      </Head>

      <Hero />
      <About />
      <Statics />
      <Services />
      <Industries />
      <Testimonials />
      <Collab />
      {/* <FloatingWhatsApp phoneNumber="919906514212" accountName="Alterera"/> */}
    </>
  );
}
