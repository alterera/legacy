import BlogsClient from "@/components/blogs/BlogsClient";
import { getBlogs } from "@/lib/queries";

export const revalidate = 3600;

export default async function BlogsPage() {
  const blogs = await getBlogs();
  return <BlogsClient blogs={blogs} />;
}
