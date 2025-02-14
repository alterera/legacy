"use client";

import React, { useState, useMemo } from "react";
import LogoSlider from "@/ui/LogoWall";

const logoImgs = [
  {
    imgUrl: "/assets/stacks/adsword.svg",
    altText: "React Bits Logo",
    category: "Web",
  },
  {
    imgUrl: "/assets/stacks/appstore.svg",
    altText: "React Bits Logo",
    category: "App",
  },
  {
    imgUrl: "/assets/stacks/aws.svg",
    altText: "React Bits Logo",
    category: "Server",
  },
  {
    imgUrl: "/assets/stacks/cloudflare.svg",
    altText: "React Bits Logo",
    category: "Server",
  },
  {
    imgUrl: "/assets/stacks/django.svg",
    altText: "React Bits Logo",
    category: "Web",
  },
  {
    imgUrl: "/assets/stacks/flutter.svg",
    altText: "React Bits Logo",
    category: "App",
  },
  {
    imgUrl: "/assets/stacks/google-cloud.svg",
    altText: "React Bits Logo",
    category: "Server",
  },
  {
    imgUrl: "/assets/stacks/js.svg",
    altText: "React Bits Logo",
    category: "Web",
  },
  {
    imgUrl: "/assets/stacks/meta.svg",
    altText: "React Bits Logo",
    category: "Marketing",
  },
  {
    imgUrl: "/assets/stacks/meta.svg",
    altText: "React Bits Logo",
    category: "CMS",
  },
];

const categories = ["All", "Web", "Marketing", "Server", "App", "CMS"];

const Tech = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Optimize filtering with useMemo()
  const filteredLogos = useMemo(() => {
    return selectedCategory === "All"
      ? logoImgs
      : logoImgs.filter((logo) => logo.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section className="max-w-7xl px-6 py-16 mx-auto">

      {/* Text Content */}
      <div className="flex flex-col items-center gap-8">
        <h1 className="text-3xl md:text-5xl">
          The{" "}
          <span className="bg-[#163435] px-2 font-bold text-white">Tech</span>{" "}
          <span className="font-bold">that</span> matters.
        </h1>

        <p className="text-gray-600 text-xl font-normal md:max-w-lg text-center">
          Unleash Your Potential with our Powerful Tech Stack: Harnessing the
          Latest Frameworks and Technologies for Digital Excellence.
        </p>
      </div>

      {/* Category Button Container */}
      <div className="flex flex-wrap justify-center gap-3 py-5">
        {categories.map((category, i) => (
          <button
            key={i}
            className={`px-4 py-2 rounded-lg transition-all duration-300 text-sm md:text-base font-medium
              ${
                selectedCategory === category
                  ? "bg-black text-white"
                  : "bg-gray-200 text-black"
              }
              hover:bg-green-300 focus-visible:ring-2 focus-visible:ring-black`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Logo Carousel */}
      <div className="relative w-full mt-10">
        <LogoSlider
          items={filteredLogos}
          direction="horizontal"
          pauseOnHover={true}
          size="clamp(8rem, 1rem + 20vmin, 25rem)"
          duration="30s"
          bgColor="#FFFFFF00"
          bgAccentColor="#FFFFFF00"
        />
      </div>
    </section>
  );
};

export default Tech;
