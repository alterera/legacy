import { notFound } from "next/navigation";
import ProductDetail from "./ProductDetail";
import { getProductBySlug, getProductSlugs } from "@/lib/queries";

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getProductSlugs();
  return slugs.map((item) => ({ product: item.slug }));
}

interface PageProps {
  params: Promise<{ product: string }>;
}

export default async function ProductPage({ params }: PageProps) {
  const { product } = await params;
  const productData = await getProductBySlug(product);

  if (!productData) {
    notFound();
  }

  return <ProductDetail productData={productData} />;
}
