import { Metadata } from "next";
import { getServiceMetadata } from "@/lib/queries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}): Promise<Metadata> {
  const { service } = await params;

  try {
    const serviceData = await getServiceMetadata(service);

    if (!serviceData) {
      return {
        title: "Service Not Found",
        description: "The requested service could not be found.",
      };
    }

    const description =
      serviceData.description ||
      serviceData.whyChooseUs ||
      "Explore our professional services and solutions.";

    return {
      metadataBase: new URL("https://alterera.net"),
      title: `${serviceData.title} | ${serviceData.label} | Alterera Networks`,
      description,
      openGraph: {
        title: `${serviceData.title} | ${serviceData.label} | Alterera Networks`,
        description,
        url: `https://alterera.net/services/${service}`,
        siteName: "Alterera Networks",
        images: [
          {
            url: serviceData.image || "https://alterera.net/opengraph-image",
            width: 1200,
            height: 630,
            alt: serviceData.title,
          },
        ],
        locale: "en_US",
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: `${serviceData.title} | ${serviceData.label} | Alterera Networks`,
        description,
        images: [serviceData.image || "https://alterera.net/opengraph-image"],
      },
      alternates: {
        canonical: `https://alterera.net/services/${service}`,
      },
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: "Service | Alterera Networks",
      description: "Explore our professional services and solutions.",
    };
  }
}
