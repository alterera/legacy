"use client";

import React from "react";
import { useParams } from "next/navigation";
import { FiCheck } from "react-icons/fi";
import { GiRecycle } from "react-icons/gi";
import WhyUs from "@/components/embla/WhyUsSlider";
import { EmblaOptionsType } from "embla-carousel";
import "../../embla.css";
import OurSerivesSlider from "@/components/embla/OurServicesSlider";
import Image from "next/image";
import Statics from "@/components/Statics";
import Collab from "@/components/Collab";

// import EmblaCarousel from '@/components/testimonials/EmblaCarousel'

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
  description: string;
  listItems: string[];
  ending: string;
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
  description: string;
  listItems: string[];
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

const services: Record<string, ServiceData> = {
  "saas-development": {
    label: "SaaS Solutions",
    title: "SaaS Development",
    description:
      "We create high-quality websites with Next.js, React, and modern technologies.",
    services: [
      "CMS Powered Website",
      "Scalable Web Solution",
      "Secure Hosting & Deployments",
      "Dynamic Content Management",
      "SEO & Performance Optimization",
      "Custom UI/UX Development",
    ],
    whyChooseUs:
      "We build fully dynamic, CMS-driven websites that put content control in your hands without compromising performance or security.",
    carouselItems: [
      {
        title: "CMS Powered",
        description: "Easily manage and update your content.",
        icon: "Cog",
        bgColor: "#FFD700",
      },
      {
        title: "Secure Hosting",
        description: "Reliable and scalable hosting solutions.",
        icon: "Cog",
        bgColor: "#FF5733",
      },
      {
        title: "SEO Optimization",
        description: "Enhance visibility and search ranking.",
        icon: "Cog",
        bgColor: "#33A1FF",
      },
      {
        title: "Custom UI/UX",
        description: "Tailored experiences for better engagement.",
        icon: "Cog",
        bgColor: "#28A745",
      },
      {
        title: "Scalable Solutions",
        description: "Future-proof web development strategies.",
        icon: "Cog",
        bgColor: "#9C27B0",
      },
    ],
    coreServices: [
      {
        title: "Cloud Architecture and Management",
        description:
          "The backbone of every successful SaaS platform is a secure, scalable, and efficient cloud infrastructure. We specialise in designing and managing robust cloud solutions to ensure seamless operations, optimised performance, and minimal downtime.",
        btnTitle: "Learn More",
        btnUrl: "#",
        image: "/assets/data.png",
      },
      {
        title: "Cloud Architecture and Management 2",
        description:
          "The backbone of every successful SaaS platform is a secure, scalable, and efficient cloud infrastructure. We specialise in designing and managing robust cloud solutions to ensure seamless operations, optimised performance, and minimal downtime.",
        btnTitle: "Learn More",
        btnUrl: "#",
        image: "/assets/data.png",
      },
    ],
    howItWorks: [
      {
        icon: "Wrench", // Lucide icon name
        title: "Planning",
        description: "Strategize for success.",
        timeline: "1 Week",
      },
      {
        icon: "Code", // Lucide icon name
        title: "Development",
        description: "Code and build efficiently.",
        timeline: "4-8 Weeks",
      },
      {
        icon: "Bug", // Lucide icon name
        title: "Testing",
        description: "Ensure quality and security.",
        timeline: "1 Week",
      },
      {
        icon: "Rocket", // Lucide icon name
        title: "Deployment",
        description: "Launch the project successfully.",
        timeline: "Ongoing",
      },
    ],
    strategies: {
      icon: "GiRecycle",
      title: "Strategy",
      heading: "SaaS Roadmap",
      description:
        "A well-defined strategy is crucial for a successful SaaS product. Our roadmap includes:",
      listItems: ["List 1", "List 2"],
      ending:
        "With a robust strategy, we help you minimize risks, optimize costs, and accelerate time to market.",
    },
    visual: {
      title: "Growth & Maintenance",
      description:
        "Post-launch, we provide continuous monitoring, updates, and support to keep your SaaS running smoothly.",
    },
    techStack: {
      heading: "Tech We Use",
      description:
        "We leverage modern frameworks, cloud platforms, and security protocols to ensure a robust SaaS product.",
      listItems: [
        "✔️ Scalable Infrastructure",
        "✔️ Cloud-Native",
        "✔️ API-First Design",
        "✔️ Multi-Tenancy Support",
        "✔️ Security & Compliance",
      ],
      stacks: [
        { image: "/assets/tech/svelte.svg", name: "React" },
        { image: "/assets/tech/svelte.svg", name: "Node.js" },
        { image: "/assets/tech/svelte.svg", name: "Tailwind CSS" },
        { image: "/assets/tech/svelte.svg", name: "Docker" },
        { image: "/assets/tech/svelte.svg", name: "Firebase" },
      ],
    },
  },
};

// const OPTIONS: EmblaOptionsType = { loop: true };

const ServicePage = () => {
  const params = useParams<{ service: string }>();
  const serviceName = params.service;

  const serviceData = services[serviceName];

  if (!serviceData) {
    return <p className="text-center py-10">Service not found.</p>;
  }

  const OPTIONS: EmblaOptionsType = { loop: true };
  // const SLIDE_COUNT = 5
  // const SLIDES = Array.from(Array(SLIDE_COUNT).keys())

  return (
    <>
      <section className="w-full">
        <div className="md:px-28 px-6 pt-28 pb-16 text-white">
          <div className="flex flex-col justify-between gap-10 md:gap-64">
            <p>{serviceData.label}</p>
            <div className="flex justify-between flex-col md:flex-row gap-10">
              <div className="flex flex-col md:flex-row gap-5">
                <p className="flex items-end md:justify-center text-gray-300 text-sm">
                  Our Services
                </p>
                <div className="grid grid-cols-2 gap-6 text-sm">
                  {serviceData.services.map((service, index) => (
                    <p
                      key={index}
                      className="flex items-center gap-1 font-normal"
                    >
                      <FiCheck />
                      {service}
                    </p>
                  ))}
                </div>
              </div>
              <h1 className="text-5xl md:text-7xl font-normal md:text-end">
                {serviceData.title}
              </h1>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-t-3xl px-6 md:px-28 pt-10 md:pt-16">
          <div className="flex flex-col md:flex-row w-full h-full gap-5">
            {/* Left Section - Headline & Paragraph */}
            <div className="md:w-1/3 flex flex-col md:pt-4">
              <h2 className="text-2xl font-semibold pb-4">Why Choose Us</h2>
              <p className="text-base text-gray-700">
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
              className="w-full h-full object-cover rounded-xl"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="/assets/videos/about-l.mp4" type="video/mp4" />
            </video>
          </div>

          <div className="py-16">
            {/* <p className="text-xs">Check Out</p> */}
            <h1 className="text-4xl font-medium py-5">Our Services</h1>
            <hr className="pb-10 w-52" />
            <OurSerivesSlider
              slides={serviceData.coreServices}
              options={OPTIONS}
            />
          </div>

          <div className="py-10">
            <h1 className="text-4xl font-medium pb-2">How it Works</h1>
            <p className="pb-10">A streamlined process for SaaS success.</p>

            <div className="flex flex-col md:flex-row justify-between gap-5">
              {serviceData.howItWorks.map((work, i) => {
                return (
                  <div
                    key={i}
                    className="hover:shadow-md w-full p-5 border rounded-xl flex flex-col gap-3"
                  >
                    {/* Dynamic Lucide Icon with Background */}
                    <div className="bg-gray-100 p-4 rounded-full w-fit">
                      <Image src={'/assets/icons/star.svg'} height={15} width={15} alt="ast" />
                    </div>

                    <h1 className="font-medium text-2xl">{work.title}</h1>
                    <p className="text-sm">{work.description}</p>
                    <p className="text-sm bg-gray-100 px-4 w-fit rounded-2xl">
                      Timeline: {work.timeline}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="bg-gray-50 py-14">
          <div className="md:px-28 px-6 flex flex-col md:flex-row justify-between gap-5">
            <div className="md:w-1/3 border p-8 rounded-2xl bg-white hover:shadow-lg">
              <span className="bg-gray-100 py-2 px-4 rounded-full flex items-center w-fit gap-3 font-semibold mb-5">
                <GiRecycle color="black" size={20} />
                {serviceData.strategies.title}
              </span>
              <h1 className="text-3xl font-semibold">
                {serviceData.strategies.heading}
              </h1>
              <p className="py-5">{serviceData.strategies.description}</p>
              <ul className="list-disc leading-7">
                {serviceData.strategies.listItems.map((item, i) => (
                  <li key={i} className="flex items-center gap-2"> <FiCheck className="text-blue-500" size={16} /> {item}</li>
                ))}
              </ul>
              <p className="pt-10">{serviceData.strategies.ending}</p>
            </div>
            <div className="md:w-1/3 relative flex items-center flex-col justify-end overflow-hidden">
              {/* Background Video */}
              <video
                src="/assets/videos/about-l.mp4"
                autoPlay
                loop
                muted
                className="absolute inset-0 w-full h-full object-cover z-0 rounded-2xl"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/20 to-transparent z-[5] rounded-2xl" />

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
              <div className="grid grid-cols-3 gap-3 pb-2">
                {serviceData.techStack.stacks.map((stack, i) => (
                  <div
                    key={i}
                    className="bg-gray-50 hover:bg-gray-100 flex flex-col items-center gap-2 py-4 rounded-md h-[110px] justify-center"
                  >
                    <Image
                      src={stack.image}
                      alt={stack.name}
                      width={30}
                      height={30}
                      className=""
                    />
                    <p className="text-sm text-center">{stack.name}</p>
                  </div>
                ))}
              </div>

              <div>
                <h1 className="text-2xl font-semibold py-4">
                  {serviceData.techStack.heading}
                </h1>
                <p className="">{serviceData.techStack.description}</p>
                <ul className="py-4 leading-7">
                  {serviceData.techStack.listItems.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <Statics />
        <Collab />

        {/* <div className="bg-white py-20">
          <EmblaCarousel slides={SLIDES} options={OPTIONS} />
        </div> */}
      </section>
    </>
  );
};

export default ServicePage;
