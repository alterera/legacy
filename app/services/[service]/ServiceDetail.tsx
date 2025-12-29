"use client";

import React, { useEffect, useState } from "react";
import { FiCheck } from "react-icons/fi";
import { GiRecycle } from "react-icons/gi";
import WhyUs from "@/components/embla/WhyUsSlider";
import { EmblaOptionsType } from "embla-carousel";
import "../../embla.css";
import OurSerivesSlider from "@/components/embla/OurServicesSlider";
import Image from "next/image";
import Statics from "@/components/Statics";
import Collab from "@/components/Collab";
import { sanityClient } from "@/lib/sanity";
import { Skeleton } from "@/components/ui/skeleton";
import {
  PortableText,
  PortableTextBlock,
  PortableTextComponents,
  PortableTextComponentProps,
} from "@portabletext/react";
import { Clock } from "lucide-react";

type CarouselItem = {
  title: string;
  description: string;
  icon: string;
  bgColor: string;
};

type CoreService = {
  title: string;
  description: string;
  btnTitle: string;
  btnUrl: string;
  image: string;
};

type WorkFlow = {
  icon: string;
  title: string;
  description: string;
  timeline: string;
};

type Strategy = {
  icon: string;
  title: string;
  heading: string;
  richTextContent: PortableTextBlock[];
};

type VisualData = {
  title: string;
  description: string;
};

type TechStack = {
  image: string;
  name: string;
};

type StackData = {
  heading: string;
  richTextContent: PortableTextBlock[];
  stacks: TechStack[];
};

type ServiceData = {
  label: string;
  title: string;
  description: string;
  services: Array<string>;
  whyChooseUs: string;
  carouselItems: CarouselItem[];
  coreServices: CoreService[];
  howItWorks: WorkFlow[];
  strategies: Strategy;
  visual: VisualData;
  techStack: StackData;
};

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
          src={"/assets/icons/tick.svg"}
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

interface ServiceDetailProps {
  service: string;
}

const ServiceDetail: React.FC<ServiceDetailProps> = ({ service }) => {
  const [serviceData, setServiceData] = useState<ServiceData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchServiceData = async () => {
      try {
        const query = `*[_type == "service" && slug.current == $service][0]{
          label,
          title,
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
        const data = await sanityClient.fetch(query, { service });
        setServiceData(data);
      } catch (err) {
        setError("Failed to fetch service data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (service) {
      fetchServiceData();
    }
  }, [service]);

  if (loading) {
    return (
      <section className="w-full">
        {/* Blue Top Section Skeleton */}
        <div className="md:px-28 px-6 pt-36 pb-16 text-white">
          <div className="flex flex-col justify-between gap-10 md:gap-48">
            <Skeleton className="h-5 w-32 bg-white/20" />
            <div className="flex justify-between flex-col md:flex-row gap-10">
              <div className="flex flex-col md:flex-row gap-5">
                <Skeleton className="h-5 w-20 bg-white/20" />
                <div className="grid grid-cols-2 gap-4 md:gap-x-20">
                  <Skeleton className="h-5 w-24 bg-white/20" />
                  <Skeleton className="h-5 w-28 bg-white/20" />
                  <Skeleton className="h-5 w-20 bg-white/20" />
                  <Skeleton className="h-5 w-26 bg-white/20" />
                </div>
              </div>
              <Skeleton className="h-20 md:h-24 w-full md:w-[60%] bg-white/20" />
            </div>
          </div>
        </div>

        {/* White Bottom Section Skeleton */}
        <div className="bg-white rounded-t-[2rem] px-6 md:px-28 pt-10 md:pt-16">
          <div className="flex flex-col md:flex-row w-full h-full gap-5 mb-10">
            <div className="md:w-1/3 flex flex-col md:pt-4">
              <Skeleton className="h-7 w-40 mb-4" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-5/6" />
            </div>
            <div className="md:w-2/3">
              <Skeleton className="h-64 w-full rounded-2xl" />
            </div>
          </div>

          <Skeleton className="h-36 w-full rounded-2xl mb-10" />

          <div className="py-16">
            <Skeleton className="h-5 w-32 mb-5" />
            <Skeleton className="h-10 w-48 mb-10" />
            <Skeleton className="h-64 w-full rounded-2xl" />
          </div>

          <div className="py-10">
            <Skeleton className="h-10 w-48 mb-2" />
            <Skeleton className="h-5 w-64 mb-10" />
            <div className="flex flex-col md:flex-row justify-between gap-5">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-full p-5 border rounded-xl">
                  <Skeleton className="h-12 w-12 rounded-full mb-3" />
                  <Skeleton className="h-7 w-32 mb-2" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-5/6 mb-3" />
                  <Skeleton className="h-6 w-24 rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gray-50 py-14">
          <div className="md:px-28 px-6 flex flex-col md:flex-row justify-between gap-5">
            <div className="md:w-1/3 border p-8 rounded-2xl bg-white">
              <Skeleton className="h-8 w-32 mb-5" />
              <Skeleton className="h-8 w-48 mb-5" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-5/6" />
            </div>
            <div className="md:w-1/3 relative">
              <Skeleton className="h-96 w-full rounded-2xl" />
            </div>
            <div className="md:w-1/3 rounded-2xl border bg-white p-6">
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Skeleton key={i} className="h-20 w-full rounded-xl" />
                ))}
              </div>
              <Skeleton className="h-7 w-40 mb-4" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return <p className="text-center py-10">{error}</p>;
  }

  if (!serviceData) {
    return <p className="text-center py-10">Service not found.</p>;
  }

  const OPTIONS: EmblaOptionsType = { loop: true };

  return (
    <>
      <section className="w-full">
        <div className="md:px-28 px-6 pt-36 pb-16 text-white">
          <div className="flex flex-col justify-between gap-10 md:gap-48">
            <p className="text-white/80 font-medium">{serviceData.label}</p>
            <div className="flex justify-between flex-col md:flex-row gap-10">
              <div className="flex flex-col md:flex-row gap-5">
                <p className="flex items-end md:justify-center text-gray-300 text-sm">
                  Features
                </p>
                <div className="grid grid-cols-2 gap-4 md:gap-x-20 text-sm md:text-base font-medium cursor-pointer">
                  {serviceData.services.map((service, index) => (
                    <p
                      key={index}
                      className="flex items-center gap-1 text-white/80 hover:text-white"
                    >
                      <FiCheck />
                      {service}
                    </p>
                  ))}
                </div>
              </div>
              <h1 className="md:text-end text-5xl font-normal text-white md:w-[60%] md:text-6xl lg:text-right lg:text-7xl xl:text-8xl">
                {serviceData.title}
              </h1>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-t-[2rem] px-6 md:px-28 pt-10 md:pt-16">
          <div className="flex flex-col md:flex-row w-full h-full gap-5">
            {/* Left Section - Headline & Paragraph */}
            <div className="md:w-1/3 flex flex-col md:pt-4">
              <h2 className="text-2xl font-medium pb-4">• Why Choose Us</h2>
              <p className="text-base text-[#807f7f]">
                {serviceData.whyChooseUs}
              </p>
            </div>

            {/* Right Section - Slider */}
            <div className="md:w-2/3">
              <WhyUs slides={serviceData.carouselItems} options={OPTIONS} />
            </div>
          </div>

          <div className="h-36 mt-10">
            <video
              className="w-full h-full object-cover rounded-2xl"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="/assets/videos/industry.mp4" type="video/mp4" />
            </video>
          </div>

          <div className="py-16">
            <span className="text-sm font-medium">• Solution Features</span>
            <h1 className="text-4xl font-medium py-5">Our Services</h1>
            <hr className="pb-10 w-52" />
            <div className="relative">
              <OurSerivesSlider
                slides={serviceData.coreServices}
                options={OPTIONS}
              />
            </div>
          </div>

          <div className="py-10">
            <h1 className="text-4xl font-medium pb-2">How it Works</h1>
            <p className="pb-10 text-gray-600">
              A streamlined process for SaaS success.
            </p>

            <div className="flex flex-col md:flex-row justify-between gap-5">
              {serviceData.howItWorks.map((work, i) => (
                <div
                  key={i}
                  className="hover:shadow-md w-full p-5 border rounded-xl flex flex-col gap-3"
                >
                  {/* Dynamic Icon with Background */}
                  <div className="bg-gray-100 p-4 rounded-full w-fit">
                    {work.icon && (
                      <Image
                        src={work.icon}
                        alt={work.title || "Workflow icon"}
                        width={35}
                        height={35}
                      />
                    )}
                  </div>

                  <h1 className="font-medium text-2xl">
                    <span className="text-3xl font-bold text-primary/20">
                      {i + 1}{" "}
                    </span>
                    {work.title}
                  </h1>
                  <p className="text-sm">{work.description}</p>
                  <p className="inline-flex items-center gap-2 rounded-full bg-primary/5 px-4 py-1 text-sm text-primary w-fit">
                    <Clock size={14} /> {work.timeline}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gray-50 py-14">
          <div className="md:px-28 px-6 flex flex-col md:flex-row justify-between gap-5">
            <div className="md:w-1/3 border p-8 rounded-2xl bg-white hover:shadow-lg">
              <span className="bg-primary/5 px-4 py-2 rounded-full flex items-center w-fit gap-3 font-medium mb-5">
                <GiRecycle color="black" size={20} />
                {serviceData.strategies.title}
              </span>
              <h1 className="text-3xl font-medium pb-5">
                {serviceData.strategies.heading}
              </h1>
              <div className="prose max-w-none">
                <PortableText
                  value={serviceData.strategies.richTextContent}
                  components={components}
                />
              </div>
            </div>
            <div className="md:w-1/3 relative flex items-center flex-col justify-end overflow-hidden">
              {/* Background Video */}
              <video
                src="/assets/videos/industry.mp4"
                autoPlay
                loop
                muted
                className="absolute inset-0 w-full h-full object-cover z-0 rounded-2xl"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent z-[5] rounded-2xl" />

              {/* Content */}
              <div className="relative m-2 rounded-2xl z-10 text-white p-5">
                <h1 className="text-2xl md:text-3xl py-5 font-medium border-b-[0.01px] border-slate-50">
                  {serviceData.visual.title}
                </h1>
                <div className="w-full flex flex-col md:flex-row justify-between py-5 gap-5">
                  <p className="text-sm">{serviceData.visual.description}</p>
                </div>
              </div>
            </div>

            <div className="md:w-1/3 rounded-2xl border bg-white p-6">
              <div className="grid grid-cols-3 gap-4">
                {serviceData.techStack.stacks.map((stack, i) => (
                  <div
                    key={i}
                    className="group flex flex-col items-center gap-3 rounded-xl bg-gray-50 p-4 transition-all hover:bg-primary/5"
                  >
                    {stack.image && (
                      <div className="w-16 h-8 flex items-center justify-center">
                        <Image
                          src={stack.image}
                          alt={stack.name}
                          width={40}
                          height={40}
                          className="object-cover rounded-lg"
                        />
                      </div>
                    )}
                    <p className="text-sm text-center">{stack.name}</p>
                  </div>
                ))}
              </div>

              <div>
                <h1 className="text-2xl font-medium py-4">
                  {serviceData.techStack.heading}
                </h1>
                <div className="prose max-w-none">
                  <PortableText
                    value={serviceData.techStack.richTextContent}
                    components={components}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <Statics />
        <Collab />
      </section>
    </>
  );
};

export default ServiceDetail; 