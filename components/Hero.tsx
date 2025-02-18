import Link from "next/link";
import React from "react";
import GradientText from "./ui/gradient-text";
import { FiCheck } from "react-icons/fi";
import { HeroData } from "@/data/HeroData";

interface CardProps {
  title: string;
  description: string;
  variant?: "light" | "dark";
  className?: string;
}

const Hero = () => {
  return (
    <section className="flex flex-col gap-8 md:justify-between px-6 md:px-16 py-10 md:py-28 relative h-100 ">
      <div className="flex flex-col justify-between gap-10 h-full z-20">
        {/* Header */}
        <header className="flex justify-between flex-col md:flex-row w-full">
          <p className="text-sm md:text-base text-white">{HeroData.tagline}</p>
          <h1 className="md:text-end text-4xl md:text-5xl font-extrabold text-white leading-tight max-w-xl">
            {HeroData.title}
          </h1>
        </header>

        {/* Content */}
        <div className="flex flex-col md:flex-row md:items-center justify-between text-white">
          {/* Left Section - Text & Button */}
          <div className="flex flex-col justify-around h-full md:max-w-lg gap-5">
            <div className="flex flex-col gap-5 items-start">
              <p className="text-white">{HeroData.description}</p>
              <Link
                href="/get-started"
                aria-label="Get Started with our services"
                className="bg-red-400"
              >
                <GradientText
                  showBorder={true}
                  className="px-3 py-1"
                  colors={[
                    "#40ffaa",
                    "#4079ff",
                    "#40ffaa",
                    "#4079ff",
                    "#40ffaa",
                  ]}
                >
                  Get Started
                </GradientText>
              </Link>
            </div>

            {/* Services */}
            <div className="mb-10">
              <p className="text-slate-300 text-xl pb-5">Our Services</p>
              <div className="grid grid-cols-2 gap-4">
                {HeroData.services.map((service, index) => (
                  <p key={index} className="flex items-center gap-1">
                    <FiCheck />
                    {service}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Right Section - Cards */}
          <div className="grid grid-cols-2 gap-4 w-full md:max-w-md">
            {HeroData.stats.map((stat, index) => (
              <Card
                key={index}
                title={stat.title}
                description={stat.description}
                variant={index % 2 === 0 ? "light" : "dark"}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Primary Card (White Background)
const Card: React.FC<CardProps> = ({ title, description, variant = "light", className = "" }) => {
  return (
    <div className={`p-6 rounded-xl shadow-lg flex flex-col justify-between aspect-square w-full
      ${variant === "light" ? "bg-white/10 text-white" : "bg-gray-900 text-white"} ${className}
    `}>
      <h2 className="text-3xl font-bold">{title}</h2>
      <p className="text-xl">{description}</p>
    </div>
  );
};

export default Hero;
