import { Metadata } from "next";
import { sanityClient } from "@/lib/sanity";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  try {
    const query = `*[_type == "blog" && slug.current == $slug][0]{
      title,
      excerpt,
      "featuredImage": featuredImage.asset->url,
      author,
      publishedAt,
      category,
      tags
    }`;
    const blog = await sanityClient.fetch(query, { slug });

    if (!blog) {
      return {
        title: "Blog Not Found | Alterera Networks",
        description: "The blog post you're looking for doesn't exist.",
      };
    }

    const title = `${blog.title} | Alterera Networks`;
    const description = blog.excerpt || `Read ${blog.title} on Alterera Networks. ${blog.category ? `Category: ${blog.category}` : ""}`;
    const image = blog.featuredImage || "https://alterera.net/og.png";
    const url = `https://alterera.net/blogs/${slug}`;

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        url,
        siteName: "Alterera Networks",
        images: [
          {
            url: image,
            width: 1200,
            height: 630,
            alt: blog.title,
          },
        ],
        type: "article",
        publishedTime: blog.publishedAt,
        authors: [blog.author],
        tags: blog.tags || [],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [image],
      },
      alternates: {
        canonical: url,
      },
      keywords: blog.tags?.join(", ") || blog.category || "",
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: "Blog | Alterera Networks",
      description: "Read our latest blog posts and insights.",
    };
  }
}

