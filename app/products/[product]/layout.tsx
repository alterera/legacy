import { generateMetadata } from "./metadata";
import ProductDetailPage from "./page";

export { generateMetadata };

export default async function PortfolioDetailLayout({ params }: { params: Promise<{ product: string }> }) {
  return <ProductDetailPage params={params} />;
}