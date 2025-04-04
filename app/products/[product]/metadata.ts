import { Metadata } from "next";
import { sanityClient } from "@/lib/sanity";

export async function generateMetadata({ params }: { params: Promise<{ product: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const product = resolvedParams.product;

  try {
    const query = `*[_type == "product" && slug.current == $product][0]{
      name,
      description,
      category,
      industry,
      "image": image.asset->url,
      price,
      payLink
    }`;

    const productData = await sanityClient.fetch(query, { product });
    // console.log("Product Data:", productData); // Debug log

    if (!productData) {
      return {
        title: "Product Not Found",
        description: "The requested product could not be found.",
      };
    }

    const description = productData.description || `Explore our ${productData.category} product for ${productData.industry}. High-quality solution at an affordable price.`;

    return {
      metadataBase: new URL("https://alterera.net"),
      title: `${productData.name} | ${productData.category} | Alterera Networks`,
      description,
      openGraph: {
        title: `${productData.name} | ${productData.category} | Alterera Networks`,
        description,
        url: `https://alterera.net/products/${product}`,
        siteName: "Alterera Networks",
        images: [
          {
            url: productData.image || "https://alterera.net/og.png",
            width: 1200,
            height: 630,
            alt: productData.name,
          },
        ],
        locale: "en_US",
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: `${productData.name} | ${productData.category} | Alterera Networks`,
        description,
        images: [productData.image || "https://alterera.net/og.png"],
      },
      alternates: {
        canonical: `https://alterera.net/products/${product}`,
      },
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: "Product | Alterera Networks",
      description: "Explore our professional products and solutions.",
    };
  }
} 