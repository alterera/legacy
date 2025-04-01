import { Metadata } from "next";
import { sanityClient } from "@/lib/sanity";

export async function generateMetadata({ params }: { params: Promise<{ portfolio: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const portfolio = resolvedParams.portfolio;

  // Fetch project data
  const query = `*[_type == "portfolio" && slug.current == $slug][0]{
    name,
    "image": image.asset->url,
    description,
    category,
    industry,
    client
  }`;
  const project = await sanityClient.fetch(query, { slug: portfolio });

  if (!project) {
    return {
      title: "Project Not Found | Alterera",
      description: "The project you are looking for does not exist.",
      metadataBase: new URL('https://alterera.com'),
    };
  }

  return {
    metadataBase: new URL('https://alterera.com'),
    title: `${project.name} | ${project.category} | Alterera`,
    description: project.description || `View details of ${project.name}, a ${project.category} project for ${project.client} in the ${project.industry} industry.`,
    openGraph: {
      title: `${project.name} | ${project.category} | Alterera`,
      description: project.description || `View details of ${project.name}, a ${project.category} project for ${project.client} in the ${project.industry} industry.`,
      url: `https://alterera.com/portfolio/${portfolio}`,
      siteName: "Alterera",
      images: [
        {
          url: project.image || 'https://alterera.com/assets/images/og-image.jpg',
          width: 1200,
          height: 630,
          alt: project.name,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | ${project.category} | Alterera`,
      description: project.description || `View details of ${project.name}, a ${project.category} project for ${project.client} in the ${project.industry} industry.`,
      images: [project.image || 'https://alterera.com/assets/images/og-image.jpg'],
    },
    alternates: {
      canonical: `/portfolio/${portfolio}`
    }
  };
} 