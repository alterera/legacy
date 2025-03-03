"use client";

import React from "react";
import { GoArrowUpRight } from "react-icons/go";
// import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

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
    link: "/services/devops",
  },
];

const Services = ({ className }: { className?: string }) => {
  return (
    <section className={`w-full px-6 md:px-16 py-10 bg-white ${className || ""}`}>
      <h1>Our Services</h1>
      <div className="flex flex-col md:flex-row gap-5">
      {/* Left Section with Background Video */}
      <div className="md:w-[40%] flex items-center flex-col justify-end rounded-2xl relative overflow-hidden">
        {/* Background Video */}
        <video
          src="/assets/videos/cubes.mp4"
          autoPlay
          loop
          muted
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        {/* Content */}
        <div className="relative bg-white p-4 m-2 rounded-2xl z-10">
          <h1 className="text-black text-4xl font-bold pb-5">SaaS Experts</h1>

          <div className="w-full flex">
            <p>
              We provide scalable, reliable, and user-focused SaaS solutions
              that deliver real results and set your business apart.
            </p>
            <button>Learn More</button>
          </div>
        </div>
      </div>

      {/* Services List */}
      <div className="md:w-[60%] space-y-6">
        {services.map((service, index) => (
          <Link href={service.link} key={index} className="block group">
            <div className="flex flex-col md:flex-row md:items-center gap-4 p-4 rounded-xl transition transform ">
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
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </div>
                <div className="p-3 rounded-full border border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white transition">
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
