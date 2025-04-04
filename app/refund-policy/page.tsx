import { Metadata } from "next";
import { sanityClient } from "@/lib/sanity";
import PolicyPage from "@/components/PolicyPage";
import { format } from "date-fns";

export const metadata: Metadata = {
  title: "Refund Policy | Alterera",
  description:
    "Understand our refund policy and how we handle returns and refunds for our services.",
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
    <section>
      <div className="md:px-28 px-6 pt-36 pb-16 text-white">
        <div className="flex flex-col justify-between gap-10 md:gap-48">
          <p className="text-white/80 font-medium">Legal</p>
          <div className="flex justify-between flex-col md:flex-row gap-10">
            <div className="flex flex-col gap-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl md:text-end">
                {refundData.title}
              </h1>
              <p className="text-gray-400 text-sm md:text-base">
                Last updated: {format(new Date(refundData.lastUpdated), "MMMM d, yyyy")}
              </p>
            </div>
          </div>
        </div>
      </div>
      <main>
        <PolicyPage
          content={refundData.content}
        />
      </main>
    </section>
  );
}
