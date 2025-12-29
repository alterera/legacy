import { notFound } from "next/navigation";
import BlogDetail from "./BlogDetail";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPage({ params }: PageProps) {
  try {
    const resolvedParams = await params;
    
    if (!resolvedParams || !resolvedParams.slug) {
      notFound();
    }

    return <BlogDetail key={resolvedParams.slug} slug={resolvedParams.slug} />;
  } catch (error) {
    console.error("Error in BlogPage:", error);
    notFound();
  }
}
