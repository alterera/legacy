import { notFound } from "next/navigation";
import PortfolioDetail from "./PortfolioDetail";

interface PageProps {
  params: Promise<{ portfolio: string }>;
}

export default async function PortfolioPage({ params }: PageProps) {
  try {
    const resolvedParams = await params;
    // console.log('Resolved params:', resolvedParams); // Debug log
    
    if (!resolvedParams || !resolvedParams.portfolio) {
      // console.log('No portfolio found in params'); // Debug log
      notFound();
    }

    return <PortfolioDetail slug={resolvedParams.portfolio} />;
  } catch (error) {
    console.error('Error in PortfolioPage:', error); // Debug log
    notFound();
  }
}