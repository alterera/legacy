import { generateMetadata } from "./metadata";
import BlogPage from "./page";

export { generateMetadata };

export default async function BlogLayout({ params }: { params: Promise<{ slug: string }> }) {
  return <BlogPage params={params} />;
}

