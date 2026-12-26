import { notFound } from "next/navigation";
import CaseStudyDetail from "./CaseStudyDetail";
import { getPortfolioBySlug, getPortfolioSlugs } from "@/lib/queries";

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getPortfolioSlugs();
  return slugs.map((item) => ({ slug: item.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const portfolioData = await getPortfolioBySlug(slug);

  if (!portfolioData) {
    notFound();
  }

  return <CaseStudyDetail portfolioData={portfolioData} />;
}
