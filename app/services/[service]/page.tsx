import ServiceDetail from "./ServiceDetail";

export default async function ServicePage({ params }: { params: Promise<{ service: string }> }) {
  const resolvedParams = await params;
  return <ServiceDetail service={resolvedParams.service} />;
}
