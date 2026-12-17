import { notFound } from "next/navigation";
import ServiceDetail, { type ServiceData } from "./ServiceDetail";
import { getServiceBySlug, getServiceSlugs } from "@/lib/queries";

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getServiceSlugs();
  return slugs.map((item) => ({ service: item.slug }));
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service } = await params;
  const serviceData = await getServiceBySlug(service);

  if (!serviceData) {
    notFound();
  }

  return <ServiceDetail slug={service} serviceData={serviceData as ServiceData} />;
}
