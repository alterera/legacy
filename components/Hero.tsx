import Link from "next/link";
import React from "react";
import { BsArrowRight } from "react-icons/bs";
import { FiCheck } from "react-icons/fi";
import { HeroData } from "@/data/HeroData";
import CountUp from "./ui/count-up";
import Image from "next/image";
// import Spline from "@splinetool/react-spline/next";

// interface CardProps {
//   title: string;
//   description: string;
//   variant?: "light" | "dark";
//   className?: string;
// }

const Hero = () => {
  return (
    <section className="flex bg-[#192448] flex-col gap-8 md:justify-between px-6 md:px-28 py-10 md:py-28 pt-24 relative text-white">
      <div className="absolute inset-0 w-full h-full md:flex hidden">
        {/* <Spline scene="https://prod.spline.design/rBQmLEFeaROb20fb/scene.splinecode" /> */}
      </div>
      {/* bg-blue-500 h-screen   justify-center text-white */}
      <div className="flex flex-col justify-between h-full z-20 gap-20">
        {/* Header */}
        <header className="flex justify-between flex-col gap-5 md:flex-row w-full h-full">
          <p className="text-sm md:text-base w-1/2">{HeroData.tagline}</p>
          <h1 className="md:text-end text-4xl md:text-6xl font-semibold md:w-1/2">
            {HeroData.title}
          </h1>
        </header>

        {/* Content */}
        <div className="flex flex-col md:flex-row md:items-end justify-between  h-full">
          {/* Left Section - Text & Button */}
          <div className="flex flex-col md:max-w-2xl gap-12 md:gap-36 h-full">
            <div className="flex flex-col items-start gap-8">
              <p className="">{HeroData.description}</p>
              <Link
                href="/get-started"
                aria-label="Get Started with our services"
                className="px-2 bg-white/20 py-2 rounded-full flex items-center gap-2 hover:bg-white/30 transition-all duration-300 hover:scale-[1.02]"
              >
                <p className="pl-4">Let&apos;s Talk</p>
                <span className="rounded-full p-2 bg-white text-[#192448]">
                  <BsArrowRight size={20} />
                </span>
              </Link>
            </div>

            {/* Services */}
            <div className="flex flex-col md:flex-row gap-4 h-full pb-10 md:pb-0">
              {/* Left Section (Our Services) */}
              <div className="pr-10 flex flex-col justify-end">
                <p className="text-sm md:text-base mt-auto">Our Services</p>
              </div>

              {/* Right Section (Services List) */}
              <div className="grid grid-cols-2 gap-8">
                {HeroData.services.map((service, index) => (
                  <p key={index} className="flex items-center gap-1 text-sm text-gray-300 font-medium">
                    <FiCheck />
                    {service}
                  </p>
                ))}
              </div>
            </div>
            {/* </Slide> */}
          </div>

          {/* Right Section - Cards */}
          <div className="grid grid-cols-2 gap-4 w-full md:max-w-md">
            <div className="p-6 rounded-xl shadow-lg flex flex-col justify-between aspect-square w-full bg-[#1E2B51] hover:scale-[1.05] transition-all duration-300 cursor-pointer">
              <div className="text-4xl md:text-5xl font-semibold">
                <CountUp
                  from={0}
                  to={4}
                  separator=","
                  direction="up"
                  duration={1}
                  className="count-up-text"
                />
                <span>+</span>
                <p>Years</p>
              </div>
              <p className="text-base md:text-xl">Of Experience</p>
            </div>

            <div className="p-6 rounded-xl shadow-lg flex flex-col justify-between aspect-square w-full bg-white hover:scale-[1.05] transition-all duration-300 cursor-pointer">
              <div className="flex ">
                <Image
                  src="/assets/react.svg"
                  height={30}
                  width={30}
                  alt="react"
                  className="bg-[#1D1046] rounded-full p-1"
                />
                <Image
                  src="/assets/react.svg"
                  height={30}
                  width={30}
                  alt="react"
                  className="bg-[#1D1046] rounded-full p-1"
                />
                <Image
                  src="/assets/react.svg"
                  height={30}
                  width={30}
                  alt="react"
                  className="bg-[#1D1046] rounded-full p-1"
                />
              </div>
              <p className="text-xs text-[#4B5563]">
                your partner in design excellence
              </p>
            </div>

            <div className="p-6 rounded-xl shadow-lg flex flex-col justify-between aspect-square w-full bg-white hover:scale-[1.05] transition-all duration-300 cursor-pointer">
              <div className="text-5xl font-semibold md:text-6xl text-black">
                <CountUp
                  from={0}
                  to={96}
                  separator=","
                  direction="up"
                  duration={1}
                  className="count-up-text"
                />
                %
              </div>
              <p className="text-xs text-[#4B5563]">
                Customer Success Rate after we helped them with software
              </p>
            </div>
            <div className="p-6 rounded-xl shadow-lg flex flex-col justify-between aspect-square w-full bg-[#00000066] hover:scale-[1.05] transition-all duration-300 cursor-pointer">
              <div className="text-xs text-center bg-blue-950 px-1  md:px-4 rounded-full">
                all round support
              </div>
              <div>
                <p className="text-2xl md:text-lg font-semibold">
                  Quality Support
                </p>
                <span className="hidden md:flex text-xs">
                  We support you throughout your digital transformation journey.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
