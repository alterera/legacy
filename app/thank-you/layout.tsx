import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thank You | Alterera Networks",
  description: "Thank you for your purchase or inquiry with Alterera Networks.",
  robots: { index: false, follow: false },
  alternates: {
    canonical: "https://alterera.net/thank-you",
  },
};

export default function ThankYouLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen">{children}</div>;
}
