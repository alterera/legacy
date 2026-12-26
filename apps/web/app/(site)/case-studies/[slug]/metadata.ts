import { Metadata } from "next";
import { getPortfolioMetadata } from "@/lib/queries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPortfolioMetadata(slug);

  if (!project) {
    return {
      title: "Case Study Not Found | Alterera Networks",
      description: "The case study you are looking for does not exist.",
    };
  }

  const description =
    project.description ||
    `View details of ${project.name}, a ${project.category} project in the ${project.industry} industry.`;

  return {
    metadataBase: new URL("https://alterera.net"),
    title: `${project.name} case study | Alterera Networks`,
    description,
    openGraph: {
      title: `${project.name} case study | Alterera Networks`,
      description,
      url: `https://alterera.net/case-studies/${slug}`,
      siteName: "Alterera Networks",
      images: [
        {
          url: project.image || "https://alterera.net/opengraph-image",
          width: 1200,
          height: 630,
          alt: project.name,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} case study | Alterera Networks`,
      description,
      images: [project.image || "https://alterera.net/opengraph-image"],
    },
    alternates: {
      canonical: `https://alterera.net/case-studies/${slug}`,
    },
  };
}
