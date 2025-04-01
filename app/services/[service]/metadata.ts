import { Metadata } from "next";
import { sanityClient } from "@/lib/sanity";

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const service = resolvedParams.service;

  const query = `*[_type == "service" && slug.current == $service][0]{
    name,
    description,
    category,
    industry,
    "image": image.asset->url,
    client
  }`;

  const serviceData = await sanityClient.fetch(query, { service });

  if (!serviceData) {
    return {
      title: "Service Not Found",
      description: "The requested service could not be found.",
    };
  }

  const description = serviceData.description || `Explore our ${serviceData.category} services for ${serviceData.industry}. We deliver high-quality solutions tailored to your needs.`;

  return {
    metadataBase: new URL("https://alterera.com"),
    title: `${serviceData.name} | ${serviceData.category} Services | Alterera Networks`,
    description,
    openGraph: {
      title: `${serviceData.name} | ${serviceData.category} Services | Alterera Networks`,
      description,
      url: `https://alterera.com/services/${service}`,
      siteName: "Alterera Networks",
      images: [
        {
          url: serviceData.image || "/assets/images/og-image.jpg",
          width: 1200,
          height: 630,
          alt: serviceData.name,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${serviceData.name} | ${serviceData.category} Services | Alterera Networks`,
      description,
      images: [serviceData.image || "/assets/images/og-image.jpg"],
    },
    alternates: {
      canonical: `https://alterera.com/services/${service}`,
    },
  };
} 