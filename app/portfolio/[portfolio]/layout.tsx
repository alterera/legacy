import { generateMetadata } from "./metadata";
import PortfolioDetailPage from "./page";

export { generateMetadata };

export default async function PortfolioDetailLayout({ params }: { params: Promise<{ portfolio: string }> }) {
  const resolvedParams = await params;
  return <PortfolioDetailPage slug={resolvedParams.portfolio} />;
} 