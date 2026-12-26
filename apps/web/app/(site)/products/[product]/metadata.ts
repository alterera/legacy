import { Metadata } from "next";
import { getProductMetadata } from "@/lib/queries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ product: string }>;
}): Promise<Metadata> {
  const { product } = await params;

  try {
    const productData = await getProductMetadata(product);

    if (!productData) {
      return {
        title: "Product Not Found",
        description: "The requested product could not be found.",
      };
    }

    const description =
      productData.description ||
      `Explore our ${productData.category} product for ${productData.industry}.`;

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
            url: productData.image || "https://alterera.net/opengraph-image",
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
        images: [productData.image || "https://alterera.net/opengraph-image"],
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
