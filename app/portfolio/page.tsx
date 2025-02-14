"use client";

import React, { useState } from "react";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "E-Commerce Website",
    image: "/assets/services/s-1.avif",
    category: "Web",
    tags: ["React", "Tailwind", "Next.js"],
  },
  {
    id: 2,
    title: "Food Delivery App",
    image: "/assets/services/s-2.avif",
    category: "App",
    tags: ["Flutter", "Firebase", "Node.js"],
  },
  {
    id: 3,
    title: "Brand Identity Design",
    image: "/assets/services/s-1.avif",
    category: "Branding",
    tags: ["Photoshop", "Illustrator", "Canva"],
  },
  {
    id: 4,
    title: "Portfolio Website",
    image: "/assets/services/s-2.avif",
    category: "Web",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 5,
    title: "Mobile Banking App",
    image: "/assets/services/s-1.avif",
    category: "App",
    tags: ["Kotlin", "Swift", "GraphQL"],
  },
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
              ${selectedCategory === category ? "bg-black text-white" : "bg-gray-200 text-black"}`}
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
    </section>
  );
};

export default Portfolio;