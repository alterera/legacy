"use client";

import React, { useState } from "react";
import CountUp from "@/ui/CountUp";

const projects = [
  {
    id: 1,
    title: "Al Haq Education",
    image: "/assets/services/s-1.avif",
    category: "App",
    tags: ["Flutter", "Laravel", "Tailwind"],
  },
  {
    id: 2,
    title: "Mukaria Mart LLP",
    image: "/assets/services/s-2.avif",
    category: "Web",
    tags: ["Wordpress", "Meta", "WhatsApp API"],
  },
  {
    id: 3,
    title: "RentnGo Travels India Pvt. Ltd.",
    image: "/assets/services/s-1.avif",
    category: "Web",
    tags: ["Photoshop", "Illustrator", "Canva"],
  },
  {
    id: 4,
    title: "Density Electrohub Pvt. Ltd.",
    image: "/assets/services/s-2.avif",
    category: "Web",
    tags: ["Wordpress", "Cloudinary", "SEO"],
  },
  {
    id: 5,
    title: "St. Mary's School",
    image: "/assets/services/s-1.avif",
    category: "Web",
    tags: ["Wordpress", "SEO"],
  },
];

const stats = [
  { title: "SaaS Platform", count: 3, label: "Active" },
  { title: "Web Apps", count: 5, label: "Deployed" },
  { title: "Mobile Apps", count: 4, label: "Live" },
];

const categories = ["All", "Web", "App", "Branding"];

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      {/* Heading */}
      <h1 className="text-3xl md:text-5xl text-center font-bold">
        Our <span className="bg-[#163435] px-2 text-white">Portfolio</span>
      </h1>
      <p className="text-center text-lg text-gray-600 mt-4">
        Showcasing our latest projects across multiple domains.
      </p>

      {/* Filter Section */}
      <div className="flex justify-center gap-3 mt-6 flex-wrap">
        {categories.map((category, index) => (
          <button
            key={index}
            className={`px-4 py-2 rounded-md transition-all duration-300 text-sm md:text-base 
              ${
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

      {/* Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="relative group overflow-hidden rounded-lg shadow-xl cursor-pointer"
          >
            {/* Background Image */}
            <div
              className="w-full h-64 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
              style={{ backgroundImage: `url(${project.image})` }}
            ></div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end items-start p-8">
              <h3 className="text-lg font-bold text-white">{project.title}</h3>
              <div className="flex gap-2 mt-2">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="bg-white text-black px-2 py-1 text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-10 md:flex-row md:justify-between py-10 mt-10">
        {stats.map((stat, index) => (
          <div key={index} className="relative flex flex-col mx-auto md:items-start px-6">
            <p>{stat.title}</p>
            <p className="flex items-baseline gap-2">
              <CountUp
                from={0}
                to={stat.count}
                separator=","
                duration={1}
                className="count-up-text text-6xl md:text-8xl font-bold"
              />
              <span>{stat.label}</span>
            </p>
            {/* Vertical line for desktop view except last item */}
            {index < stats.length - 1 && (
              <div className="hidden md:block absolute top-0 -right-16 h-full w-px bg-gray-300"></div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
