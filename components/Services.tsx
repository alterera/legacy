"use client";

import React from "react";
import { GoArrowUpRight } from "react-icons/go";
// import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import GradientText from "./ui/gradient-text";
import { Button } from "./ui/button";

const services = [
  {
    title: "Web Development",
    description: "We build modern, responsive, and high-performance websites.",
    image: "/assets/s-1.jpg",
    link: "/services/web-development",
  },
  {
    title: "App Development",
    description:
      "We create powerful mobile and web applications tailored to your needs.",
    image: "/assets/s-1.jpg",
    link: "/services/app-development",
  },
  {
    title: "DevOps Solutions",
    description:
      "We optimize and automate your infrastructure for maximum efficiency.",
    image: "/assets/s-1.jpg",
    link: "/services/devops-solutions",
  },
];

const Services = ({ className }: { className?: string }) => {
  return (
    <section
      className={`w-full px-6 md:px-28 py-10 bg-white ${className || ""}`}
    >
      <h1 className="my-5">
        <GradientText
          colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
        >
          &#x2022; OUR SERVICES
        </GradientText>
      </h1>

      <div className="flex flex-col md:flex-row gap-7">
        {/* Left Section with Background Video */}
        <div className="md:w-[40%] flex items-center flex-col justify-end rounded-2xl relative overflow-hidden h-[400px] md:h-auto">
          {/* Background Video */}
          <video
            src="/assets/videos/cubes.mp4"
            autoPlay
            loop
            muted
            className="absolute inset-0 w-full h-full object-cover z-0"
          />

          {/* Content */}
          <div className="relative bg-[#192448] px-4 py-2 m-3 rounded-xl z-10 text-white">
            <Image
              src="/assets/icons/star.svg"
              alt="star"
              height={33}
              width={33}
              className="absolute top-5 right-5"
            />
            <h1 className="text-2xl md:text-5xl py-5 md:py-10 border-b-[0.01px] border-slate-50">
              <span className="font-semibold text-5xl md:text-7xl">SaaS</span>{" "}
              Experts
            </h1>
            <div className="w-full flex flex-col md:flex-row justify-between py-5 gap-5">
              <p className="text-sm">
                We provide scalable, reliable, and user-focused SaaS solutions
                that deliver real results and set your business apart.
              </p>
              <Link href={"/services/saas-development"}>
                <Button variant="outline" className="text-black w-fit">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Services List */}
        <div className="w-full md:w-[60%] space-y-6">
          {services.map((service, index) => (
            <Link href={service.link} key={index} className="block group">
              <div className="flex flex-col md:flex-row md:items-center gap-4 md:p-4 rounded-xl transition transform ">
                {/* Image */}
                <Image
                  src={service.image}
                  alt={service.title}
                  className="md:w-44 w-full h-44 object-cover rounded-2xl"
                  width={176}
                  height={176}
                />

                {/* Text Content */}
                <div className="flex justify-between w-full items-center">
                  <div>
                    <h3 className="text-2xl font-semibold text-gray-900 group-hover:text-blue-600 transition">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {service.description}
                    </p>
                  </div>
                  <div className="p-2 md:p-3 rounded-full border border-blue-900 text-blue-900 group-hover:bg-blue-900 group-hover:text-white transition">
                    <GoArrowUpRight size={24} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
