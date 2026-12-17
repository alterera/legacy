import { Metadata } from "next";
import { sanityClient } from "@/lib/sanity";
import PolicyPage from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Refund Policy | Alterera Networks",
  description:
    "Understand our refund policy and how we handle returns and refunds for our services.",
  openGraph: {
    title: "Refund Policy | Alterera Networks",
    description:
      "Understand our refund policy and how we handle returns and refunds for our services.",
    url: "https://alterera.net/refund-policy",
    siteName: "Alterera Networks",
    type: "website",
  },
  alternates: { canonical: "https://alterera.net/refund-policy" },
};

async function getRefundData() {
  const query = `*[_type == "policy" && type == "refund"][0]{
    title,
    content,
    lastUpdated,
    metaDescription
  }`;

  const data = await sanityClient.fetch(query);
  return data;
}

export default async function RefundPage() {
  const refundData = await getRefundData();
  return (
    <PolicyPage
      path="/refund-policy"
      title={refundData?.title}
      lastUpdated={refundData?.lastUpdated}
      content={refundData?.content}
    />
  );
}
