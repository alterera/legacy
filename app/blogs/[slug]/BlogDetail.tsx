"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { sanityClient } from "@/lib/sanity";
import { Skeleton } from "@/components/ui/skeleton";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  PortableText,
  PortableTextComponents,
  PortableTextBlock,
} from "@portabletext/react";
import { ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";

// Type for PortableText span (text node)
interface PortableTextSpan {
  _type: "span";
  text: string;
  marks?: string[];
  [key: string]: unknown;
}

// Helper function to extract text from PortableText children
const extractTextFromChildren = (children: React.ReactNode | string | React.ReactNode[]): string => {
  if (typeof children === 'string') return children;
  if (Array.isArray(children)) {
    return children.map((child) => extractTextFromChildren(child)).join('');
  }
  if (React.isValidElement(children)) {
    const props = children.props as { children?: React.ReactNode };
    if (props?.children) {
      return extractTextFromChildren(props.children);
    }
  }
  if (typeof children === 'object' && children !== null && 'text' in children) {
    return (children as { text?: string }).text || '';
  }
  return '';
};

// Helper function to extract text from block value
const extractTextFromBlock = (block: PortableTextBlock): string => {
  if (!block || typeof block !== 'object') return '';
  const blockWithChildren = block as PortableTextBlock & { children?: unknown[] };
  if (!blockWithChildren.children || !Array.isArray(blockWithChildren.children)) return '';
  return blockWithChildren.children
    .map((child) => {
      if (typeof child === 'object' && child !== null && 'text' in child) {
        return (child as PortableTextSpan).text || '';
      }
      return '';
    })
    .join('')
    .trim();
};

interface BlogData {
  title: string;
  slug: string;
  author: string;
  publishedAt: string;
  excerpt: string;
  featuredImage: string;
  content: PortableTextBlock[];
  category: string;
  tags: string[];
  readingTime: number;
}

interface RelatedBlog {
  title: string;
  slug: string;
  featuredImage: string;
  publishedAt: string;
  excerpt: string;
}

interface TableOfContentsItem {
  id: string;
  text: string;
  level: number;
}

const components: PortableTextComponents = {
  list: {
    bullet: ({ children }) => (
      <ul className="list-none space-y-3 pl-6 my-6">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal pl-6 space-y-3 my-6">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="flex items-start gap-3 relative">
        <span className="absolute left-[-1.5rem] top-2 w-2 h-2 rounded-full bg-[#192448] flex-shrink-0"></span>
        <span className="leading-relaxed text-gray-700">{children}</span>
      </li>
    ),
    number: ({ children }) => (
      <li className="pl-2 leading-relaxed text-gray-700">{children}</li>
    ),
  },
  block: {
    normal: ({ children }) => {
      return <p className="mb-6 leading-relaxed text-gray-700 text-base">{children}</p>;
    },
    h1: ({ children, value }) => {
      const text = extractTextFromChildren(children) || extractTextFromBlock(value);
      const id = text ? text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '') : 'heading-1';
      return (
        <h1 id={id} className="text-4xl font-bold mb-6 mt-8 text-gray-900 scroll-mt-20">
          {children}
        </h1>
      );
    },
    h2: ({ children, value }) => {
      const text = extractTextFromChildren(children) || extractTextFromBlock(value);
      const id = text ? text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '') : 'heading-2';
      return (
        <h2 id={id} className="text-3xl font-semibold mb-4 mt-8 text-gray-900 scroll-mt-20">
          {children}
        </h2>
      );
    },
    h3: ({ children, value }) => {
      const text = extractTextFromChildren(children) || extractTextFromBlock(value);
      const id = text ? text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '') : 'heading-3';
      return (
        <h3 id={id} className="text-2xl font-medium mb-4 mt-6 text-gray-900 scroll-mt-20">
          {children}
        </h3>
      );
    },
    h4: ({ children, value }) => {
      const text = extractTextFromChildren(children) || extractTextFromBlock(value);
      const id = text ? text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '') : 'heading-4';
      return (
        <h4 id={id} className="text-xl font-medium mb-3 mt-5 text-gray-900 scroll-mt-20">
          {children}
        </h4>
      );
    },
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-[#192448] pl-6 italic my-6 text-gray-700 bg-gray-50 py-4 rounded-r-lg">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-gray-900">{children}</strong>
    ),
    em: ({ children }) => (
      <em className="italic">{children}</em>
    ),
    code: ({ children }) => (
      <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono text-gray-800">
        {children}
      </code>
    ),
    link: ({ children, value }) => (
      <a
        href={value?.href}
        target={value?.blank ? "_blank" : undefined}
        rel={value?.blank ? "noopener noreferrer" : undefined}
        className="text-[#192448] hover:underline font-medium"
      >
        {children}
      </a>
    ),
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null;
      return (
        <div className="my-8">
          <Image
            src={value.asset.url}
            alt={value.alt || "Blog image"}
            width={800}
            height={500}
            className="w-full h-auto rounded-lg"
          />
          {value.caption && (
            <p className="text-sm text-gray-500 mt-2 text-center italic">
              {value.caption}
            </p>
          )}
        </div>
      );
    },
  },
};

interface BlogDetailProps {
  slug: string;
}

const BlogDetail: React.FC<BlogDetailProps> = ({ slug }) => {
  const [blogData, setBlogData] = useState<BlogData | null>(null);
  const [relatedBlogs, setRelatedBlogs] = useState<RelatedBlog[]>([]);
  const [prevBlog, setPrevBlog] = useState<{ title: string; slug: string } | null>(null);
  const [nextBlog, setNextBlog] = useState<{ title: string; slug: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeHeading, setActiveHeading] = useState<string>("");

  const form = useForm({
    defaultValues: {
      email: "",
    },
  });

  // Extract table of contents from content
  const tableOfContents = useMemo(() => {
    if (!blogData?.content) return [];
    
    const toc: TableOfContentsItem[] = [];
    
    const extractHeadings = (blocks: PortableTextBlock[]) => {
      blocks.forEach((block) => {
        if (block._type === "block" && block.style && ["h1", "h2", "h3", "h4"].includes(block.style)) {
          const text = extractTextFromBlock(block);
          if (text) {
            const id = text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
            toc.push({
              id,
              text,
              level: parseInt(block.style.charAt(1)) || 2,
            });
          }
        }
      });
    };
    
    extractHeadings(blogData.content);
    return toc;
  }, [blogData?.content]);

  // Handle scroll to update active heading
  useEffect(() => {
    if (tableOfContents.length === 0) return;

    const handleScroll = () => {
      const headings = tableOfContents.map((item) => {
        const element = document.getElementById(item.id);
        return { id: item.id, element, top: element?.getBoundingClientRect().top || 0 };
      });

      const visibleHeadings = headings.filter(
        (h) => h.element && h.top >= 0 && h.top < 200
      );

      if (visibleHeadings.length > 0) {
        setActiveHeading(visibleHeadings[0].id);
      } else {
        // Find the last heading that's above the viewport
        const aboveViewport = headings.filter((h) => h.top < 0);
        if (aboveViewport.length > 0) {
          setActiveHeading(aboveViewport[aboveViewport.length - 1].id);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, [tableOfContents]);

  const onSubmit = async (data: { email: string }) => {
    try {
      setIsSubmitting(true);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: "Newsletter Subscriber",
          email: data.email,
          message: "Newsletter subscription request",
          formType: "Newsletter Subscription",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to subscribe");
      }

      toast.success("Successfully subscribed to newsletter!");
      form.reset();
    } catch (error: unknown) {
      console.error("Error subscribing:", error);
      toast.error("Failed to subscribe. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    // Reset state when slug changes
    setLoading(true);
    setError(null);
    setBlogData(null);
    setRelatedBlogs([]);
    setPrevBlog(null);
    setNextBlog(null);
    setActiveHeading("");

    const fetchBlogData = async () => {
      try {
        // Fetch current blog
        const query = `*[_type == "blog" && slug.current == $slug][0]{
          title,
          "slug": slug.current,
          author,
          publishedAt,
          excerpt,
          "featuredImage": featuredImage.asset->url,
          content,
          category,
          tags,
          readingTime
        }`;
        const data = await sanityClient.fetch(query, { slug });
        
        if (!data) {
          setError("Blog not found");
          setLoading(false);
          return;
        }

        setBlogData(data);

        // Fetch related blogs (same category, exclude current)
        const relatedQuery = `*[_type == "blog" && category == $category && slug.current != $slug] | order(publishedAt desc) [0...3]{
          title,
          "slug": slug.current,
          "featuredImage": featuredImage.asset->url,
          publishedAt,
          excerpt
        }`;
        const related = await sanityClient.fetch(relatedQuery, {
          category: data.category,
          slug: data.slug,
        });
        setRelatedBlogs(related);

        // Fetch previous and next blogs
        const allBlogsQuery = `*[_type == "blog"] | order(publishedAt desc) {
          title,
          "slug": slug.current
        }`;
        const allBlogs = await sanityClient.fetch<Array<{ title: string; slug: string }>>(allBlogsQuery);
        const currentIndex = allBlogs.findIndex((b) => b.slug === data.slug);
        
        if (currentIndex > 0) {
          setNextBlog(allBlogs[currentIndex - 1]);
        }
        if (currentIndex < allBlogs.length - 1) {
          setPrevBlog(allBlogs[currentIndex + 1]);
        }
      } catch (err) {
        setError("Failed to fetch blog data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchBlogData();
    }
  }, [slug]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  if (loading) {
    return (
      <section className="w-full">
        {/* Blue Top Section Skeleton */}
        <div className="md:px-28 px-6 pt-24 pb-10 text-white">
          <div className="flex flex-col py-10 justify-between gap-10 md:gap-48">
            <Skeleton className="h-5 w-32 bg-white/20" />
            <div className="flex flex-col md:flex-row gap-16 md:gap-48">
              <div className="md:w-2/3">
                <Skeleton className="h-8 w-24 bg-white/20 mb-4 rounded-full" />
                <Skeleton className="h-16 md:h-20 w-full bg-white/20 mb-4" />
                <Skeleton className="h-6 w-full bg-white/20 mb-2" />
                <Skeleton className="h-6 w-4/5 bg-white/20" />
              </div>
              <div className="flex flex-col gap-4">
                <div>
                  <Skeleton className="h-5 w-16 bg-white/20 mb-2" />
                  <Skeleton className="h-6 w-32 bg-white/20" />
                </div>
                <div>
                  <Skeleton className="h-5 w-20 bg-white/20 mb-2" />
                  <Skeleton className="h-5 w-40 bg-white/20" />
                </div>
                <div>
                  <Skeleton className="h-5 w-28 bg-white/20 mb-2" />
                  <Skeleton className="h-5 w-24 bg-white/20" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* White Bottom Section Skeleton */}
        <div className="rounded-t-[2rem] bg-white md:px-16 px-6 pt-10 md:pt-20 pb-16">
          <div className="flex flex-col md:flex-row gap-10">
            {/* Main Content */}
            <article className="md:w-2/3">
              <Skeleton className="w-full h-64 md:h-96 rounded-2xl mb-8" />
              <div className="flex flex-wrap gap-2 mb-8">
                <Skeleton className="h-6 w-16 rounded-full" />
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-6 w-18 rounded-full" />
              </div>
              <div className="space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-8 w-48 mt-6" />
                <Skeleton className="h-4 w-full mt-4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-6 w-40 mt-6" />
                <Skeleton className="h-4 w-full mt-4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            </article>

            {/* Sidebar - Sticky */}
            <aside className="md:w-1/3 flex flex-col gap-6 sticky top-5 self-start">
              {/* Table of Contents Skeleton */}
              <div className="bg-gray-50 rounded-2xl p-6 shadow-sm">
                <Skeleton className="h-7 w-40 mb-4" />
                <div className="space-y-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Skeleton key={i} className="h-10 w-full rounded-lg" />
                  ))}
                </div>
              </div>

              {/* Newsletter Skeleton */}
              <div className="bg-gray-50 rounded-2xl p-6 shadow-sm">
                <Skeleton className="h-7 w-32 mb-2" />
                <Skeleton className="h-4 w-full mb-4" />
                <Skeleton className="h-12 w-full mb-3" />
                <Skeleton className="h-10 w-full" />
              </div>

              {/* Related Posts Skeleton */}
              <div className="bg-gray-50 rounded-2xl p-6 shadow-sm">
                <Skeleton className="h-7 w-32 mb-4" />
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i}>
                      <Skeleton className="h-32 w-full rounded-lg mb-2" />
                      <Skeleton className="h-5 w-full mb-1" />
                      <Skeleton className="h-4 w-24" />
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    );
  }

  if (error || !blogData) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">{error || "Blog not found"}</p>
        <Link href={'/blogs'} className="text-[#192448] hover:underline mt-4 inline-block">
          Back to Blogs
        </Link>
      </div>
    );
  }

  // Generate structured data for SEO
  const structuredData = blogData ? {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blogData.title,
    description: blogData.excerpt,
    image: blogData.featuredImage,
    datePublished: blogData.publishedAt,
    author: {
      "@type": "Person",
      name: blogData.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Alterera Networks",
      logo: {
        "@type": "ImageObject",
        url: "https://alterera.net/logo-white.svg",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://alterera.net/blogs/${blogData.slug}`,
    },
    articleSection: blogData.category,
    keywords: blogData.tags?.join(", ") || "",
  } : null;

  return (
    <section className="w-full">
      {/* Structured Data for SEO */}
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      )}
      {/* Header Section */}
      <div className="md:px-28 px-6 pt-24 pb-10 text-white">
        <div className="flex flex-col py-10 justify-between gap-10 md:gap-48">
          <Link
            href={"/blogs"}
            className="font-medium text-white/80 hover:text-white transition-colors flex items-center gap-2 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back To Blogs
          </Link>
          <div className="flex flex-col md:flex-row gap-16 md:gap-48">
            <div className="md:w-2/3">
              {blogData.category && (
                <span className="inline-block px-4 py-2 bg-white/10 text-white text-sm font-medium rounded-full mb-4">
                  {blogData.category.charAt(0).toUpperCase() +
                    blogData.category.slice(1).replace("-", " ")}
                </span>
              )}
              <h1 className="text-5xl md:text-7xl font-normal mb-4">
                {blogData.title}
              </h1>
              <p className="w-full md:w-[90%] mt-2 text-base md:text-lg text-white/80 lg:text-xl">
                {blogData.excerpt}
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div>
                <p className="text-lg font-medium text-white/60 mb-2">
                  Author
                </p>
                <p className="text-xl font-medium">{blogData.author}</p>
              </div>
              <div>
                <p className="text-lg font-medium text-white/60 mb-2">
                  Published
                </p>
                <p className="text-base text-white/80">
                  {formatDate(blogData.publishedAt)}
                </p>
              </div>
              {blogData.readingTime && (
                <div>
                  <p className="text-lg font-medium text-white/60 mb-2">
                    Reading Time
                  </p>
                  <p className="text-base text-white/80">
                    {blogData.readingTime} min read
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="rounded-t-[2rem] bg-white md:px-16 px-6 pt-10 md:pt-20 pb-16">
        <div className="flex flex-col md:flex-row gap-10">
          {/* Main Content */}
          <article className="md:w-2/3">
            {blogData.featuredImage && (
              <div className="w-full mb-8">
                <Image
                  src={blogData.featuredImage}
                  alt={blogData.title}
                  width={1200}
                  height={600}
                  className="w-full h-auto object-cover rounded-2xl"
                  priority
                />
              </div>
            )}

            {/* Tags */}
            {blogData.tags && blogData.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-8">
                {blogData.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Blog Content */}
            <div className="prose prose-lg max-w-none">
              <PortableText value={blogData.content} components={components} />
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center mt-12 pt-8 border-t border-gray-200">
              {prevBlog ? (
                <Link
                  href={`/blogs/${prevBlog.slug}`}
                  className="flex items-center gap-2 text-[#192448] hover:underline group"
                >
                  <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                  <div className="flex flex-col">
                    <span className="text-sm text-gray-500">Previous</span>
                    <span className="font-medium">{prevBlog.title}</span>
                  </div>
                </Link>
              ) : (
                <div></div>
              )}
              {nextBlog ? (
                <Link
                  href={`/blogs/${nextBlog.slug}`}
                  className="flex items-center gap-2 text-[#192448] hover:underline group text-right"
                >
                  <div className="flex flex-col">
                    <span className="text-sm text-gray-500">Next</span>
                    <span className="font-medium">{nextBlog.title}</span>
                  </div>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              ) : (
                <div></div>
              )}
            </div>
          </article>

          {/* Sidebar - Sticky */}
          <aside className="md:w-1/3 flex flex-col gap-6 sticky top-5 self-start">
            {/* Table of Contents */}
            {tableOfContents.length > 0 && (
              <div className="bg-gray-50 rounded-2xl p-6 shadow-sm">
                <h3 className="text-xl font-semibold mb-4 text-gray-900">
                  Table of Contents
                </h3>
                <nav className="space-y-2">
                  {tableOfContents.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToHeading(item.id);
                      }}
                      className={`block rounded-lg px-4 py-2 text-sm transition-colors ${
                        activeHeading === item.id
                          ? "bg-[#192448] text-white font-medium"
                          : "text-gray-600 hover:bg-white hover:text-[#192448]"
                      }`}
                      style={{ paddingLeft: `${(item.level - 1) * 1 + 1}rem` }}
                    >
                      {item.text}
                    </a>
                  ))}
                </nav>
              </div>
            )}

            {/* Newsletter Subscription */}
            <div className="bg-gray-50 rounded-2xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold mb-2 text-gray-900">
                Stay Updated
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Get the latest articles and insights straight to your inbox.
              </p>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-white"
                  {...form.register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                />
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#192448] hover:bg-[#243469]"
                >
                  {isSubmitting ? "Subscribing..." : "Subscribe"}
                </Button>
              </form>
            </div>

            {/* Related Posts */}
            {relatedBlogs.length > 0 && (
              <div className="bg-gray-50 rounded-2xl p-6 shadow-sm">
                <h3 className="text-xl font-semibold mb-4 text-gray-900">
                  Related Posts
                </h3>
                <div className="space-y-4">
                  {relatedBlogs.map((blog) => (
                    <Link
                      key={blog.slug}
                      href={`/blogs/${blog.slug}`}
                      className="block group"
                    >
                      {blog.featuredImage && (
                        <div className="relative w-full h-32 mb-2 rounded-lg overflow-hidden">
                          <Image
                            src={blog.featuredImage}
                            alt={blog.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}
                      <h4 className="font-medium text-gray-900 group-hover:text-[#192448] transition-colors line-clamp-2">
                        {blog.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">
                        {formatDate(blog.publishedAt)}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
};

export default BlogDetail;

