"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { ChevronRight, Link as LinkIcon } from "lucide-react";
import Statics from "@/components/Statics";
import Collab from "@/components/Collab";
import { sanityClient } from "@/lib/sanity";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import {
  PortableText,
  PortableTextComponents,
  PortableTextBlock,
} from "@portabletext/react";
import { ContactFormData } from "@/types/contact";

const components: PortableTextComponents = {
  list: {
    bullet: ({ children }) => (
      <ul className="list-none space-y-2 pl-5">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal pl-5 space-y-2">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="flex items-start gap-2">
        <Image
          src={"/assets/icons/tick.svg"}
          alt="tick-green"
          height={18}
          width={18}
          className="pt-1 flex-shrink-0"
        />
        <span className="leading-relaxed">{children}</span>
      </li>
    ),
    number: ({ children }) => (
      <li className="pl-2 leading-relaxed">{children}</li>
    ),
  },
  block: {
    normal: ({ children }) => {
      return <p className="mb-6 leading-relaxed">{children}</p>;
    },
    h1: ({ children }) => (
      <h1 className="text-4xl font-bold mb-4">{children}</h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-3xl font-semibold mb-4">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-2xl font-medium mb-4">{children}</h3>
    ),
    h4: ({ children }) => (
      <h3 className="text-xl font-medium my-4">{children}</h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-gray-300 pl-4 italic mb-6">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-medium">{children}</strong>
    ),
  },
};

type PortfolioData = {
  category: string;
  name: string;
  description: string;
  client: string;
  industry: string;
  techs: techProps[];
  image: string;
  overview: PortableTextBlock[];
  liveUrl: string;
  clientLogo: string;
  clientName: string;
  clientPosition: string;
  clientReview: string;
};

type techProps = {
  name: string;
  image: string;
};

interface PortfolioDetailProps {
  slug: string;
}

const PortfolioDetail: React.FC<PortfolioDetailProps> = ({ slug }) => {
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      setIsSubmitting(true);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          projectName: portfolioData?.name,
          projectCategory: portfolioData?.category,
          formType: "Portfolio Detail Form",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      toast.success("Message sent successfully!");
      form.reset();
    } catch (error: unknown) {
      console.error("Error sending message:", error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const fetchPortfolioData = async () => {
      try {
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
        const data = await sanityClient.fetch(query, { slug });
        setPortfolioData(data);
      } catch (err) {
        setError("Failed to fetch portfolio data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchPortfolioData();
    }
  }, [slug]);

  if (loading) {
    return (
      <section className="w-full">
        {/* Blue Top Section Skeleton */}
        <div className="md:px-28 px-6 pt-36 pb-16 text-white">
          <div className="flex flex-col justify-between gap-10 md:gap-40">
            <Skeleton className="h-5 w-32 bg-white/20" />
            <div className="flex justify-between flex-col md:flex-row gap-16 md:gap-28">
              <div className="flex flex-col justify-center gap-5 md:w-3/5">
                <Skeleton className="h-16 md:h-20 w-full bg-white/20 mb-4" />
                <Skeleton className="h-6 w-full bg-white/20" />
                <Skeleton className="h-6 w-4/5 bg-white/20 mt-2" />
              </div>
              <div className="md:w-2/5 flex flex-col gap-5">
                <div>
                  <Skeleton className="h-5 w-20 bg-white/20 mb-2" />
                  <Skeleton className="h-6 w-32 bg-white/20" />
                </div>
                <div>
                  <Skeleton className="h-5 w-24 bg-white/20 mb-2" />
                  <Skeleton className="h-6 w-28 bg-white/20" />
                </div>
                <div>
                  <Skeleton className="h-5 w-32 bg-white/20 mb-2" />
                  <div className="flex flex-wrap gap-2">
                    <Skeleton className="h-8 w-24 bg-white/20 rounded-full" />
                    <Skeleton className="h-8 w-28 bg-white/20 rounded-full" />
                    <Skeleton className="h-8 w-20 bg-white/20 rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* White Bottom Section Skeleton */}
        <div className="rounded-t-[2rem] bg-white">
          <div className="relative flex flex-col md:flex-row py-16 md:px-16 px-6 gap-10 w-full">
            {/* Left Section */}
            <div className="md:w-2/3">
              <Skeleton className="w-full h-64 md:h-96 rounded-2xl mb-6" />
              <div className="space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-full mt-6" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            </div>

            {/* Right Section - Sticky */}
            <div className="md:w-1/3 flex flex-col sticky top-5 self-start space-y-8">
              <div className="bg-gray-50 p-5 rounded-2xl shadow-lg">
                <Skeleton className="h-7 w-32 mb-4" />
                <div className="space-y-4">
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-24 w-full" />
                  <Skeleton className="h-10 w-full" />
                </div>
              </div>
              <div className="bg-gray-50 p-5 rounded-2xl shadow-lg">
                <Skeleton className="h-7 w-36 mb-4" />
                <Skeleton className="h-12 w-full" />
              </div>
              <div className="bg-gray-50 p-5 rounded-2xl shadow-lg">
                <Skeleton className="h-7 w-28 mb-4" />
                <div className="flex gap-4 mb-4">
                  <Skeleton className="h-20 w-20 rounded-lg" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-5 w-24" />
                    <Skeleton className="h-4 w-32" />
                  </div>
                </div>
                <Skeleton className="h-16 w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return <p className="text-center py-10">{error}</p>;
  }

  if (!portfolioData) {
    return <p className="text-center py-10">Portfolio not found.</p>;
  }

  return (
    <section className="w-full">
      <div className="md:px-28 px-6 pt-36 pb-16 text-white">
        <div className="flex flex-col justify-between gap-10 md:gap-40">
          <p className="flex-shrink-0 text-base font-medium text-white/80">
            {portfolioData.category}
          </p>
          <div className="flex justify-between flex-col md:flex-row gap-16 md:gap-28">
            <div className="flex flex-col justify-center gap-5 md:w-3/5">
              <h1 className="font-custom text-5xl font-medium text-white md:text-6xl lg:text-7xl">
                {portfolioData.name}
              </h1>
              <p className="mt-6 text-base lg:text-lg text-white/80">
                {portfolioData.description}
              </p>
            </div>

            <div className="md:w-2/5 flex flex-col gap-5">
              <div>
                <p className="text-lg font-medium text-white/60">Client</p>
                <p className="text-xl font-medium py-2">
                  {portfolioData.client}
                </p>
              </div>
              <div>
                <p className="text-lg font-medium text-white/60">Industry</p>
                <p className="text-xl font-medium py-2">
                  {portfolioData.industry}
                </p>
              </div>
              <div>
                <p className="text-lg font-medium text-white/60 pb-2">
                  Technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {portfolioData.techs?.map((tech, i) => (
                    <div
                      className="flex gap-2 rounded-full bg-white/10 px-4 py-1 text-white"
                      key={i}
                    >
                      <Image
                        src={tech.image}
                        height={18}
                        width={18}
                        alt={tech.name}
                      />
                      <p className="text-xs md:text-sm">{tech.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-t-[2rem] bg-white">
        <div className="relative flex flex-col md:flex-row py-16 md:px-16 px-6 gap-10 w-full">
          {/* Left Section */}
          <div className="md:w-2/3">
            <div className="w-full">
              <Image
                src={portfolioData.image}
                width={500}
                height={250}
                alt="project-image"
                className="w-full object-cover rounded-2xl border"
              />
            </div>

            <div className="pt-10">
              <PortableText
                value={portfolioData.overview}
                components={components}
              />
            </div>
          </div>

          {/* Right Section - Sticky */}
          <div className="md:w-1/3 flex flex-col sticky top-5 self-start space-y-8">
            <div className="bg-gray-50 p-5 rounded-2xl shadow-lg">
              <h1 className="text-2xl font-medium pb-3">Start Project</h1>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <div className="">
                  <Input
                    className="bg-white py-5"
                    placeholder="Your name"
                    {...form.register("name", { required: true })}
                  />
                </div>
                <div className="pt-5">
                  <Input
                    className="bg-white py-5"
                    placeholder="Your email"
                    type="email"
                    {...form.register("email", { required: true })}
                  />
                </div>
                <div className="w-full pt-5">
                  <Textarea
                    className="bg-white pb-10"
                    placeholder="Type your message here..."
                    {...form.register("message", { required: true })}
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-5 bg-[#192448] text-white font-medium py-2 rounded-lg hover:bg-[#243469] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Let's Talk"}
                </button>
              </form>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl shadow-lg">
              <h1 className="text-2xl font-medium pb-3">Project Resource</h1>
              <Link
                href={portfolioData.liveUrl}
                className="bg-white flex py-3 px-4 justify-between font-medium rounded-md hover:shadow-md"
              >
                <p className="flex items-center gap-2">
                  <LinkIcon size={18} /> Live Link
                </p>
                <ChevronRight />
              </Link>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl shadow-lg">
              <h1 className="text-2xl font-medium pb-3">Client Review</h1>
              <div className="flex justify-between gap-5 items-center ">
                <Image
                  src={portfolioData.clientLogo}
                  height={100}
                  width={200}
                  alt="inc"
                  className="w-1/2 bg-blue-700 p-2 rounded-lg"
                />
                <div className="w-1/2">
                  <p className="font-medium">{portfolioData.clientName}</p>
                  <p className="text-sm">{portfolioData.clientPosition}</p>
                </div>
              </div>
              <p className="pt-4 text-gray-600 text-sm">
                &ldquo;{portfolioData.clientReview}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
      <Statics />
      <Collab />
    </section>
  );
};

export default PortfolioDetail; 