import { Metadata } from "next";
import { sanityClient } from "@/lib/sanity";

export async function generateMetadata({ params }: { params: Promise<{ product: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const product = resolvedParams.product;

  // Fetch project data
  const query = `*[_type == "product" && slug.current == $slug][0]{
    name,
    "image": image.asset->url,
    description,
    price
  }`;
  const productx = await sanityClient.fetch(query, { slug: product });

  if (!productx) {
    return {
      title: "Product Not Found | Alterera",
      description: "The product you are looking for does not exist.",
      metadataBase: new URL('https://alterera.net'),
    };
  }

  return {
    metadataBase: new URL('https://alterera.net'),
    title: `${productx.name} | Alterera`,
    description: productx.description || `View details of ${productx.name}, a ${productx.category} product in the ${productx.industry} industry.`,
    openGraph: {
      title: `${productx.name} | Alterera`,
      description: productx.description || `View details of ${productx.name}, a ${productx.category} product in the ${productx.industry} industry.`,
      url: `https://alterera.com/products/${productx}`,
      siteName: "Alterera",
      images: [
        {
          url: productx.image || 'https://alterera.com/assets/images/og-image.jpg',
          width: 1200,
          height: 630,
          alt: productx.name,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${productx.name} | ${productx.category} | Alterera`,
      description: productx.description || `View details of ${productx.name}, a ${productx.category} project in the ${productx.industry} industry.`,
      images: [productx.image || 'https://alterera.net/assets/images/og.png'],
    },
    alternates: {
      canonical: `/products/${productx}`
    }
  };
} 