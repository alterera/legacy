import { cache } from "react";
import { sanityClient } from "./sanity";

export const revalidate = 3600;

// --- Slug lists for generateStaticParams ---

export const getBlogSlugs = cache(async () => {
  const query = `*[_type == "blog"]{ "slug": slug.current }`;
  return sanityClient.fetch<Array<{ slug: string }>>(query);
});

export const getProductSlugs = cache(async () => {
  const query = `*[_type == "product"]{ "slug": slug.current }`;
  return sanityClient.fetch<Array<{ slug: string }>>(query);
});

export const getPortfolioSlugs = cache(async () => {
  const query = `*[_type == "portfolio"]{ "slug": slug.current }`;
  return sanityClient.fetch<Array<{ slug: string }>>(query);
});

export const getServiceSlugs = cache(async () => {
  const query = `*[_type == "service"]{ "slug": slug.current }`;
  return sanityClient.fetch<Array<{ slug: string }>>(query);
});

// --- Listing queries ---

export const getBlogs = cache(async () => {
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
  return sanityClient.fetch(query);
});

export const getProducts = cache(async () => {
  const query = `*[_type == "product"]{
    category,
    industry,
    "image": image.asset->url,
    name,
    "slug": slug.current,
    techs[]{ name }
  }`;
  return sanityClient.fetch(query);
});

export const getPortfolios = cache(async () => {
  const query = `*[_type == "portfolio"]{
    category,
    industry,
    "image": image.asset->url,
    name,
    "slug": slug.current,
    techs[]{ name }
  }`;
  return sanityClient.fetch(query);
});

// --- Detail queries ---

export const getBlogBySlug = cache(async (slug: string) => {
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
  return sanityClient.fetch(query, { slug });
});

export const getBlogMetadata = cache(async (slug: string) => {
  const query = `*[_type == "blog" && slug.current == $slug][0]{
    title,
    excerpt,
    "featuredImage": featuredImage.asset->url,
    author,
    publishedAt,
    category,
    tags
  }`;
  return sanityClient.fetch(query, { slug });
});

export const getRelatedBlogs = cache(async (category: string, slug: string) => {
  const query = `*[_type == "blog" && category == $category && slug.current != $slug] | order(publishedAt desc) [0...3]{
    title,
    "slug": slug.current,
    "featuredImage": featuredImage.asset->url,
    publishedAt,
    excerpt
  }`;
  return sanityClient.fetch(query, { category, slug });
});

export const getBlogNavigation = cache(async (slug: string) => {
  const allBlogsQuery = `*[_type == "blog"] | order(publishedAt desc) {
    title,
    "slug": slug.current
  }`;
  const allBlogs = await sanityClient.fetch<
    Array<{ title: string; slug: string }>
  >(allBlogsQuery);
  const currentIndex = allBlogs.findIndex((b) => b.slug === slug);
  const prevBlog =
    currentIndex < allBlogs.length - 1 ? allBlogs[currentIndex + 1] : null;
  const nextBlog = currentIndex > 0 ? allBlogs[currentIndex - 1] : null;
  return { prevBlog, nextBlog };
});

export const getProductBySlug = cache(async (slug: string) => {
  const query = `*[_type == "product" && slug.current == $slug][0]{
    category,
    name,
    price,
    payLink,
    description,
    industry,
    techs[] {
      name,
      "image": image.asset->url
    },
    "image": image.asset->url,
    overview,
    liveUrl,
    videoUrl,
    details[] { name, info },
    slug
  }`;
  return sanityClient.fetch(query, { slug });
});

export const getProductMetadata = cache(async (slug: string) => {
  const query = `*[_type == "product" && slug.current == $slug][0]{
    name,
    description,
    "image": image.asset->url,
    category,
    industry
  }`;
  return sanityClient.fetch(query, { slug });
});

export const getPortfolioBySlug = cache(async (slug: string) => {
  const query = `*[_type == "portfolio" && slug.current == $slug][0]{
    category,
    name,
    description,
    client,
    industry,
    techs[] {
      name,
      "image": image.asset->url
    },
    "image": image.asset->url,
    overview,
    liveUrl,
    "clientLogo": clientLogo.asset->url,
    clientName,
    clientPosition,
    clientReview
  }`;
  return sanityClient.fetch(query, { slug });
});

export const getPortfolioMetadata = cache(async (slug: string) => {
  const query = `*[_type == "portfolio" && slug.current == $slug][0]{
    name,
    description,
    "image": image.asset->url,
    category,
    industry
  }`;
  return sanityClient.fetch(query, { slug });
});

export const getServiceBySlug = cache(async (slug: string) => {
  const query = `*[_type == "service" && slug.current == $slug][0]{
    label,
    title,
    description,
    "image": image.asset->url,
    whyChooseUs,
    services,
    carouselItems[] {
      title,
      description,
      "icon": icon.asset->url,
      bgColor
    },
    coreServices[]{
      title,
      description,
      btnTitle,
      btnUrl,
      "image": image.asset->url
    },
    howItWorks[] {
      "icon": icon.asset->url,
      title,
      description,
      timeline
    },
    strategies {
      title,
      heading,
      richTextContent
    },
    visual,
    techStack {
      heading,
      richTextContent,
      stacks[] {
        "image": image.asset->url,
        name
      }
    }
  }`;
  return sanityClient.fetch(query, { slug });
});

export const getServiceMetadata = cache(async (slug: string) => {
  const query = `*[_type == "service" && slug.current == $slug][0]{
    title,
    label,
    description,
    "image": image.asset->url,
    whyChooseUs
  }`;
  return sanityClient.fetch(query, { slug });
});
