import { notFound } from "next/navigation";
import BlogDetail from "./BlogDetail";
import {
  getBlogBySlug,
  getBlogNavigation,
  getBlogSlugs,
  getRelatedBlogs,
} from "@/lib/queries";

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getBlogSlugs();
  return slugs.map((item) => ({ slug: item.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPage({ params }: PageProps) {
  const { slug } = await params;
  const blogData = await getBlogBySlug(slug);

  if (!blogData) {
    notFound();
  }

  const [relatedBlogs, navigation] = await Promise.all([
    getRelatedBlogs(blogData.category, blogData.slug),
    getBlogNavigation(blogData.slug),
  ]);

  return (
    <BlogDetail
      blogData={blogData}
      relatedBlogs={relatedBlogs}
      prevBlog={navigation.prevBlog}
      nextBlog={navigation.nextBlog}
    />
  );
}
