import CaseStudiesClient from "@/components/case-studies/CaseStudiesClient";
import { getPortfolios } from "@/lib/queries";

export const revalidate = 3600;

export default async function CaseStudiesPage() {
  // Case studies are the Sanity "portfolio" documents.
  const studies = await getPortfolios();
  return <CaseStudiesClient studies={studies} />;
}
