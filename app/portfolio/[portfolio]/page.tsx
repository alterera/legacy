"use client";

import Image from "next/image";
import React from "react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ChevronRight, Link as LinkIcon } from "lucide-react";
import Statics from "@/components/Statics";
import Collab from "@/components/Collab";
import { useParams } from "next/navigation";

type PortfolioData = {
  category: string;
  name: string;
  description: string;
  client: string;
  industry: string;
  techs: techProps[];
  image: string;
  overview: string;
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

const projects: Record<string, PortfolioData> = {
  "saint-vivekanand-school": {
    category: "Web Development",
    name: "St. Vivekanand School",
    description:
      "We were tasked with transforming a complex Figma design into a fully functional website for Indic Lancers, emphasizing a sophisticated user interface (UI) and user experience (UX). The project involved implementing a dark mode tailored for gaming servers and developing multiple interconnected pages to showcase their diverse services.",
    client: "St. Vivekanand School - Nipun Gupta",
    industry: "Education",
    techs: [
      {
        name: "SvelteKit",
        image: "/assets/tech/svelte.svg",
      },
    ],
    image: "/assets/projects/indic.png",
    overview: "lorem ipsum",
    liveUrl: "https://stvivekanandschool.com",
    clientLogo: "/assets/clients/indic.png",
    clientName: "Nipun Gupta",
    clientPosition: "Director at St. Vivekanand School",
    clientReview:
      "The team successfully brought our complex design to life, delivering a website that is both visually stunning and highly functional. The dark mode and intricate UI elements have been executed flawlessly, providing our users with an exceptional experience.",
  },
};

const PortfolioPage = () => {
  const params = useParams<{ portfolio: string }>();
  const portfolioName = params.portfolio;

  const portfolioData = projects[portfolioName];

  if (!portfolioData) {
    return <p className="text-center py-10">Portfolio not found.</p>;
  }
  return (
    <section className="w-full">
      <div className="md:px-28 px-6 pt-28 pb-16 text-white">
        <div className="flex flex-col justify-between gap-10 md:gap-56">
          <p>{portfolioData.category}</p>
          <div className="flex justify-between flex-col md:flex-row gap-32">
            <div className="flex flex-col justify-center gap-5 md:w-3/5">
              <h1 className="text-6xl font-medium">{portfolioData.name}</h1>
              <p className="text-gray-300 font-medium">
                {portfolioData.description}
              </p>
            </div>

            <div className="md:w-2/5 flex flex-col gap-5">
              <div>
                <p className="text-lg text-gray-300 font-medium pb-1">Client</p>
                <p className="text-xl font-medium">{portfolioData.client}</p>
              </div>
              <div>
                <p className="text-lg text-gray-300 font-medium pb-1">
                  Industry
                </p>
                <p className="text-xl font-medium">{portfolioData.industry}</p>
              </div>
              <div>
                <p className="text-lg text-gray-300 font-medium pb-2">
                  Technologies
                </p>
                <div className="flex gap-2">
                  {portfolioData.techs.map((tech, i) => (
                    <div
                      className="flex items-center gap-1 bg-white/10 w-fit px-3 py-1 rounded-2xl"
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

      <div className="rounded-t-3xl bg-white relative">
        <div className="relative flex flex-col md:flex-row py-16 md:px-16 px-6 gap-10 w-full">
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
              <h1>Project Overview</h1>
              <p>{portfolioData.overview}</p>
            </div>
          </div>
          <div className="md:w-1/3 sticky top-5 flex flex-col gap-5">
            <div className="bg-gray-100 p-5 rounded-2xl">
              <h1 className="text-2xl font-medium pb-3">Start Project</h1>
              <form action="">
                {/* <div className="flex justify-between gap-10"> */}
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
                {/* </div> */}
                <div className="w-full pt-5">
                  <Textarea
                    className="bg-white pb-10"
                    placeholder="Type your message here..."
                  />
                </div>

                <Button className="w-full mt-5">Let&apos;s Talk</Button>
              </form>
            </div>

            <div className="bg-gray-100 p-5 rounded-2xl">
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

            <div className="bg-gray-100 p-5 rounded-2xl">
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
