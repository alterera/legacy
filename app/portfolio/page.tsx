"use client";

import Collab from "@/components/Collab";
import Statics from "@/components/Statics";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { FiCheck } from "react-icons/fi";

const categories = ["All Work", "Web Development", "SaaS Development"];
const industries = [
  "All Industries",
  "IT Services",
  "Gaming",
  "Retail",
  "Manufacturing",
];

const projects = [
  {
    id: 1,
    title: "St. Vivekanand School",
    category: "Web Development",
    industry: "Education",
    image: "/assets/projects/indic.png",
    stack: ["React", "Tailwind CSS", "Sanity"],
    url: "/portfolio/saint-vivekanand-school"
  },
  {
    id: 2,
    title: "Al Haq Education",
    category: "SaaS Development",
    industry: "Education",
    image: "/assets/projects/lulu.jpg",
    stack: ["React", "Tailwind CSS", "Sanity"],
    url: ""
  },
  {
    id: 3,
    title: "Mukaria Mart LLP",
    category: "Web Development",
    industry: "Retail",
    image: "/assets/projects/xplora_ai.jpg",
    stack: ["React", "Tailwind CSS", "Sanity"],
    url: ""
  },
  {
    id: 4,
    title: "St. Mary's School",
    category: "Web Development",
    industry: "Education",
    image: "/assets/projects/xplora_ai.jpg",
    stack: ["React", "Tailwind CSS", "Sanity"],
    url: ""
  },
];

const Page = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Work");
  const [selectedIndustry, setSelectedIndustry] = useState("All Industries");

  const filteredProjects = projects.filter(
    (project) =>
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      (selectedCategory === "All Work" ||
        project.category === selectedCategory) &&
      (selectedIndustry === "All Industries" ||
        project.industry === selectedIndustry)
  );
  return (
    <section className="w-full">
      <div className="md:px-28 px-6 pt-28 pb-16 text-white">
        <div className="flex flex-col justify-between gap-10 md:gap-64">
          <p>We deliver results that matter.</p>
          <div className="flex justify-between flex-col md:flex-row gap-10">
            <div className="flex flex-col md:flex-row gap-5">
              <p className="flex items-end md:justify-center text-gray-300 text-sm">
                Industries
              </p>
              <div className="grid grid-cols-2 gap-6 text-sm">
                {industries.map((service, index) => (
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
              Our Works
            </h1>
          </div>
        </div>
      </div>

      <div className="rounded-t-3xl bg-white">
        <div className="relative flex py-16 md:px-16 px-6 gap-10">
          {/* Left Sidebar */}
          <aside className="hidden md:block w-1/5 sticky top-5 overflow-y-auto">
            <h2 className="text-lg font-semibold mb-4">Search</h2>
            <input
              type="text"
              placeholder="Search projects..."
              className="w-full p-2 border rounded-md"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            <h2 className="mt-6 text-lg font-semibold">Categories</h2>
            <div className="flex flex-col gap-2 mt-2">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`p-3 rounded-xl text-left text-sm ${
                    selectedCategory === category
                      ? "bg-[#192448] text-white"
                      : "bg-gray-100"
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <h2 className="mt-6 text-lg font-semibold">Industries</h2>
            <div className="flex flex-col gap-2 mt-2">
              {industries.map((industry) => (
                <button
                  key={industry}
                  className={`p-3 rounded-xl text-left text-sm ${
                    selectedIndustry === industry
                      ? "bg-[#192448] text-white"
                      : "bg-gray-200"
                  }`}
                  onClick={() => setSelectedIndustry(industry)}
                >
                  {industry}
                </button>
              ))}
            </div>
          </aside>

          {/* Right Content (Projects) */}
          <main className="flex-1">
            <div className="grid md:grid-cols-2 gap-6">
              {filteredProjects.map((project) => (
                <Link
                  href={project.url}
                  key={project.id}
                  className="relative group shadow-lg rounded-lg overflow-hidden"
                >
                  {/* Project Image with Shadow */}
                  <div className="relative">
                    <Image
                      src={project.image}
                      alt={project.title}
                      height={100}
                      width={500}
                      className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 shadow-2xl"></div>
                    {/* Shadow effect */}
                  </div>

                  {/* Overlay for Visibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Project Details (Show on Hover) */}
                  <div className="absolute bottom-5 left-5 flex flex-col text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h2 className="text-2xl font-semibold mb-2">
                      {project.title}
                    </h2>

                    <div className="flex gap-5">
                      {project.stack.map((stack, i) => (
                        <p
                          className="text-sm font-medium bg-white/10 px-4 py-1 rounded-2xl"
                          key={i}
                        >
                          {stack}
                        </p>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </main>
        </div>
      </div>
      <Statics />
      <Collab />
    </section>
  );
};

export default Page;
