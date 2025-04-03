import { notFound } from "next/navigation";
import ProductDetail from "./ProductDetail";

interface PageProps {
  params: Promise<{ product: string }>;
}

export default async function ProductPage({ params }: PageProps) {
  try {
    const resolvedParams = await params;
    // console.log('Resolved params:', resolvedParams); // Debug log
    
    if (!resolvedParams || !resolvedParams.product) {
      // console.log('No portfolio found in params'); // Debug log
      notFound();
    }

    return <ProductDetail slug={resolvedParams.product} />;
  } catch (error) {
    console.error('Error in ProductPage:', error); // Debug log
    notFound();
  }
}