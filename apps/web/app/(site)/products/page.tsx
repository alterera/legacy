import ProductsClient from "@/components/products/ProductsClient";
import { getProducts } from "@/lib/queries";

export const revalidate = 3600;

export default async function ProductsPage() {
  const products = await getProducts();
  return <ProductsClient products={products} />;
}
