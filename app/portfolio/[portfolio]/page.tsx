"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ChevronRight, Link as LinkIcon } from "lucide-react";
import Statics from "@/components/Statics";
import Collab from "@/components/Collab";
import { useParams } from "next/navigation";
import { sanityClient } from "@/lib/sanity"; // Ensure you have a configured Sanity client
import {
  PortableText,
  PortableTextComponents,
  PortableTextBlock,
  PortableTextComponentProps,
} from "@portabletext/react";


const components: PortableTextComponents = {
  list: {
    bullet: ({ children }: PortableTextComponentProps<PortableTextBlock>) => (
      <ul className="list-disc space-y-2">{children}</ul>
    ),
    number: ({ children }: PortableTextComponentProps<PortableTextBlock>) => (
      <ol className="list-decimal pl-5 space-y-2">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }: PortableTextComponentProps<PortableTextBlock>) => (
      <li className="flex items-start gap-2">
        <Image
          src={"/assets/tick.svg"}
          alt="tick-green"
          height={18}
          width={18}
          className="pt-1"
        />
        <span className="leading-relaxed">{children}</span>
      </li>
    ),
    number: ({ children }: PortableTextComponentProps<PortableTextBlock>) => (
      <li className="pl-2 leading-relaxed">{children}</li>
    ),
  },
  block: {
    normal: ({ children }: PortableTextComponentProps<PortableTextBlock>) => (
      <p className="mb-6 leading-relaxed">{children}</p>
    ),
    h1: ({ children }: PortableTextComponentProps<PortableTextBlock>) => (
      <h1 className="text-4xl font-bold mb-4">{children}</h1>
    ),
    h2: ({ children }: PortableTextComponentProps<PortableTextBlock>) => (
      <h2 className="text-3xl font-semibold mb-4">{children}</h2>
    ),
    h3: ({ children }: PortableTextComponentProps<PortableTextBlock>) => (
      <h3 className="text-2xl font-medium mb-4">{children}</h3>
    ),
    blockquote: ({ children }: PortableTextComponentProps<PortableTextBlock>) => (
      <blockquote className="border-l-4 border-gray-300 pl-4 italic mb-6">
        {children}
      </blockquote>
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

const PortfolioPage = () => {
  const params = useParams<{ portfolio: string }>();
  const portfolioSlug = params.portfolio;
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPortfolioData = async () => {
      try {
        const query = `*[_type == "project" && slug.current == $portfolioSlug][0]{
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
        const data = await sanityClient.fetch(query, { portfolioSlug });
        setPortfolioData(data);
      } catch (err) {
        setError("Failed to fetch portfolio data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolioData();
  }, [portfolioSlug]);

  if (loading) {
    return <p className="text-center py-10">Loading...</p>;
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
          <div className="flex justify-between flex-col md:flex-row gap-28">
            <div className="flex flex-col justify-center gap-5 md:w-3/5">
              <h1 className="font-custom text-5xl font-medium text-white md:text-6xl lg:text-7xl">
                {portfolioData.name}
              </h1>
              <p className="mt-6 text-sm md:text-base lg:text-lg text-white/80">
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
                      className="flex gap-2 rounded-full bg-white/10 px-4 py-1 text-sm text-white"
                      key={i}
                    >
                      <Image
                        src={tech.image}
                        height={18}
                        width={18}
                        alt={tech.name}
                      />
                      <p className="text-sm">{tech.name}</p>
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
          <div className="md:w-1/3 flex flex-col gap-5 sticky top-5 self-start space-y-8">
            <div className="bg-gray-50 p-5 rounded-2xl shadow-lg">
              <h1 className="text-2xl font-medium pb-3">Start Project</h1>
              <form action="">
                <div className="">
                  <Input
                    className="bg-white py-5"
                    placeholder="Your name"
                  ></Input>
                </div>
                <div className="pt-5">
                  <Input
                    className="bg-white py-5"
                    placeholder="Your email"
                  ></Input>
                </div>
                <div className="w-full pt-5">
                  <Textarea
                    className="bg-white pb-10"
                    placeholder="Type your message here..."
                  />
                </div>
                <Button className="w-full mt-5">Let&apos;s Talk</Button>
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
              <p className="pt-4 text-gray-600">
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

export default PortfolioPage;
