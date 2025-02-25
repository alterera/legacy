"use client";

import React, { forwardRef, useRef } from "react";
import { GoArrowUpRight } from "react-icons/go";
import { cn } from "@/lib/utils";
import Image from "next/image";

const Circle = forwardRef<
  HTMLDivElement,
  { className?: string; children?: React.ReactNode }
>(({ className, children }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "z-10 flex size-12 items-center justify-center rounded-full border-2 bg-white p-3 shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)]",
        className
      )}
    >
      {children}
    </div>
  );
});

Circle.displayName = "Circle";

const Services = ({ className }: { className?: string }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  return (
    <>
      <section className="flex flex-col justify-between md:flex-row gap-5 px-6 md:px-16 py-10 bg-[#E7EBF3]">
        {/* <div className="flex flex-col md:flex-row max-w-6xl mx-auto gap-6"> */}
        {/* First Div - 50% width in desktop */}
        <div className="md:w-1/2 bg-[#DAE0FC] flex items-center flex-col justify-center rounded-2xl h-full">
          <div className={ cn("relative flex w-full items-center justify-center overflow-hidden", className )} ref={containerRef}>
            <video src="/assets/videos/cubes.mp4" autoPlay/>
          </div>
          <div className="bg-[#E7EBF3] p-4 m-2 rounded-2xl">
            <h1 className="text-black text-4xl font-bold pb-5">SaaS Experts</h1>
            <p className="pb-5">
              We provide scalable, reliable, and user-focused SaaS solutions
              that deliver real results and set your business apart.
            </p>
            <button className="border p-2">Learn More</button>
          </div>
        </div>

        {/* Second Div - 50% width in desktop */}
        <div className="md:w-1/2 space-y-6">
          {/* Three inner divs */}
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="flex flex-col md:flex-row md:items-center justify-center gap-4"
            >
              {/* Left Image */}
              <Image
                src='/assets/s-1.jpg' // Replace with actual image source
                alt="Item"
                className="md:w-44 w-full h-44 object-cover rounded-2xl"
                width={100} height={100}
              />

              {/* Middle Text Content */}
              <div className="flex justify-between w-full items-end">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold">Heading {item}</h3>
                  <p className="text-gray-600 text-sm">
                    This is a description for item {item}.
                  </p>
                </div>
                <button className="border p-3 rounded-full hover:bg-blue-900 text-blue-900 hover:text-white">
                <GoArrowUpRight size={36} />
              </button>
              </div>

              {/* Right Button */}
              
            </div>
          ))}
        </div>
        {/* </div> */}
      </section>
    </>
  );
};

export default Services;
