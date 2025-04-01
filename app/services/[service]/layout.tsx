import { generateMetadata } from "./metadata";
import ServicePage from "./page";

export { generateMetadata };

export default async function ServiceLayout({ params }: { params: Promise<{ service: string }> }) {
  return <ServicePage params={params} />;
} 