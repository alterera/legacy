import { Metadata } from "next";
import { sanityClient } from "@/lib/sanity";

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const service = resolvedParams.service;

  try {
    const query = `*[_type == "service" && slug.current == $service][0]{
      title,
      label,
      whyChooseUs,
    }`;

    const serviceData = await sanityClient.fetch(query, { service });
    // console.log("Service Data:", serviceData); // Debug log

    if (!serviceData) {
      return {
        title: "Service Not Found",
        description: "The requested service could not be found.",
      };
    }

    const description = serviceData.description || serviceData.whyChooseUs || "Explore our professional services and solutions.";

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
            url: serviceData.image || "/og.png",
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
        images: [serviceData.image || "/og.png"],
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