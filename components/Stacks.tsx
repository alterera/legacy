"use client";

import React, { useState } from "react";
import LogoSlider from "@/ui/LogoWall";
// import ShinyText from "@/ui/ShinyText";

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
    imgUrl: "/assets/stacks/elec.svg",
    altText: "React Bits Logo",
    category: "Server",
  },
  {
    imgUrl: "/assets/stacks/flutter.svg",
    altText: "React Bits Logo",
    category: "App",
  },
  {
    imgUrl: "/assets/stacks/go.svg",
    altText: "React Bits Logo",
    category: "Web",
  },
  {
    imgUrl: "/assets/stacks/google-cloud.svg",
    altText: "React Bits Logo",
    category: "Server",
  },
  {
    imgUrl: "/assets/stacks/google-play.svg",
    altText: "React Bits Logo",
    category: "App",
  },
  {
    imgUrl: "/assets/stacks/hostinger.svg",
    altText: "React Bits Logo",
    category: "Server",
  },
  {
    imgUrl: "/assets/stacks/instagram.svg",
    altText: "React Bits Logo",
    category: "Marketing",
  },
  {
    imgUrl: "/assets/stacks/js.svg",
    altText: "React Bits Logo",
    category: "Web",
  },
  {
    imgUrl: "/assets/stacks/mar-1.svg",
    altText: "React Bits Logo",
    category: "Marketing",
  },
  {
    imgUrl: "/assets/stacks/mar-2.svg",
    altText: "React Bits Logo",
    category: "Marketing",
  },
  {
    imgUrl: "/assets/stacks/meta.svg",
    altText: "React Bits Logo",
    category: "Marketing",
  },
  {
    imgUrl: "/assets/stacks/nginx.svg",
    altText: "React Bits Logo",
    category: "Server",
  },
  {
    imgUrl: "/assets/stacks/postman.svg",
    altText: "React Bits Logo",
    category: "Server",
  },
  {
    imgUrl: "/assets/stacks/react.svg",
    altText: "React Bits Logo",
    category: "Web",
  },
  {
    imgUrl: "/assets/stacks/sanity.svg",
    altText: "React Bits Logo",
    category: "Web",
  },
  {
    imgUrl: "/assets/stacks/shopify.svg",
    altText: "React Bits Logo",
    category: "CMS",
  },
  {
    imgUrl: "/assets/stacks/slack.svg",
    altText: "React Bits Logo",
    category: "Server",
  },
  {
    imgUrl: "/assets/stacks/wordpress.svg",
    altText: "React Bits Logo",
    category: "CMS",
  },
  {
    imgUrl: "/assets/stacks/postman.svg",
    altText: "React Bits Logo",
    category: "Server",
  },
];

const categories = ["All", "Web", "Marketing", "Server", "App", "CMS"];

const Stacks = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter logos based on selected category
  const filteredLogos =
    selectedCategory === "All"
      ? logoImgs
      : logoImgs.filter((logo) => logo.category === selectedCategory);

  return (
    <div className="mx-4 w-full text-center py-6 overflow-hidden">
      {/* Category Buttons */}
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map((category, i) => (
          <button
            key={i}
            className={`px-4 py-1 rounded-md transition-all duration-300 ${
              selectedCategory === category
                ? "bg-black text-white"
                : "bg-gray-200 text-black"
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Logo Carousel */}
      <div style={{ height: "max-content", width: "100%", position: "relative", marginTop: "3rem" }}>
        <LogoSlider
          items={filteredLogos}
          direction="horizontal"
          pauseOnHover={true}
          size="clamp(8rem, 1rem + 20vmin, 25rem)"
          duration="30s"
          bgColor="#FFFFFF"
          bgAccentColor="#FFFFFF"
        />
      </div>
    </div>
  );
};

export default Stacks;
