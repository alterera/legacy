"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { sanityClient } from "@/lib/sanity";

interface Blog {
  title: string;
  slug: string;
  author: string;
  publishedAt: string;
  excerpt: string;
  featuredImage: string;
  category: string;
  tags: string[];
  readingTime: number;
}

const BlogPage = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const query = `*[_type == "blog"] | order(publishedAt desc){
          title,
          "slug": slug.current,
          author,
          publishedAt,
          excerpt,
          "featuredImage": featuredImage.asset->url,
          category,
          tags,
          readingTime
        }`;
        const data = await sanityClient.fetch(query);
        setBlogs(data);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchBlogs();
  }, []);

  const categories = [
    "All Categories",
    "Technology",
    "Business",
    "Development",
    "Design",
    "Marketing",
    "Industry Insights",
  ];

  const filteredBlogs = blogs.filter(
    (blog) =>
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.excerpt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.tags?.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      )
  ).filter(
    (blog) =>
      selectedCategory === "All Categories" ||
      blog.category === selectedCategory.toLowerCase().replace(" ", "-")
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <section className="w-full">
      <div className="md:px-28 px-6 pt-24 pb-10 text-white">
        <div className="flex flex-col py-10 justify-between gap-10 md:gap-48">
          <p className="font-medium text-white/80">Blogs</p>
          <div className="flex flex-col md:flex-row gap-16 md:gap-48">
            <div className="md:w-2/3">
              <h1 className="text-5xl md:text-7xl font-normal mb-4">
                Insights & Articles
              </h1>
              <p className="w-full md:w-[90%] mt-2 text-base md:text-lg text-white/80 lg:text-xl">
                Stay updated with the latest trends, insights, and best
                practices in technology and digital innovation.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-lg font-medium text-white/60 mb-2">
                Our Vision
              </p>
              <p className="flex items-center gap-1">
                Delivering Value, Building Trust, and Empowering Customers
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-t-[2rem] bg-white md:px-16 px-6 pt-10 md:pt-20 pb-16">
        {/* Mobile Search and Filters */}
        <div className="md:hidden mb-6 space-y-4">
          <input
            type="text"
            placeholder="Search blogs..."
            className="w-full p-3 border rounded-md"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-xl text-sm ${
                  selectedCategory === category
                    ? "bg-[#192448] text-white"
                    : "bg-gray-100"
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="relative flex py-16 gap-10">
          {/* Left Sidebar */}
          <aside className="hidden md:block w-1/5 sticky top-5 h-fit">
            <h2 className="text-lg font-semibold mb-4">Search</h2>
            <input
              type="text"
              placeholder="Search blogs..."
              className="w-full p-2 border rounded-md mb-6"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            <h2 className="text-lg font-semibold mb-4">Categories</h2>
            <div className="flex flex-col gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`p-3 rounded-xl text-left text-sm ${
                    selectedCategory === category
                      ? "bg-[#192448] text-white"
                      : "bg-gray-100"
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </aside>

          {/* Right Content (Blogs) */}
          <main className="flex-1">
            {loading ? (
              <div className="text-center py-20">
                <p className="text-gray-500">Loading blogs...</p>
              </div>
            ) : filteredBlogs.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-500">No blogs found.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {filteredBlogs.map((blog, i) => (
                  <Link
                    href={`/blogs/${blog.slug}`}
                    key={i}
                    className="relative group shadow-lg rounded-lg overflow-hidden bg-white hover:shadow-xl transition-shadow duration-300"
                  >
                    {/* Blog Image */}
                    {blog.featuredImage && (
                      <div className="relative w-full h-64 overflow-hidden">
                        <Image
                          src={blog.featuredImage}
                          alt={blog.title}
                          height={300}
                          width={600}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    )}

                    {/* Blog Content */}
                    <div className="p-6">
                      {blog.category && (
                        <span className="inline-block px-3 py-1 bg-[#192448] text-white text-xs font-medium rounded-full mb-3">
                          {blog.category.charAt(0).toUpperCase() +
                            blog.category.slice(1).replace("-", " ")}
                        </span>
                      )}
                      <h2 className="text-2xl font-semibold mb-2 text-gray-900 group-hover:text-[#192448] transition-colors">
                        {blog.title}
                      </h2>
                      {blog.excerpt && (
                        <p className="text-gray-600 mb-4 line-clamp-2">
                          {blog.excerpt}
                        </p>
                      )}
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center gap-4">
                          <span>{blog.author}</span>
                          {blog.publishedAt && (
                            <span>{formatDate(blog.publishedAt)}</span>
                          )}
                        </div>
                        {blog.readingTime && (
                          <span>{blog.readingTime} min read</span>
                        )}
                      </div>
                      {blog.tags && blog.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-4">
                          {blog.tags.slice(0, 3).map((tag, tagIndex) => (
                            <span
                              key={tagIndex}
                              className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </section>
  );
};

export default BlogPage;
