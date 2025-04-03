"use client";

import Collab from "@/components/Collab";
import Statics from "@/components/Statics";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FiCheck } from "react-icons/fi";
import { sanityClient } from "@/lib/sanity";


const categories = ["All Products", "SaaS Solutions", "EdTech Solutions"];
const industries = [
  "All Industries",
  "IT Services",
  "Retail",
  "Hospitality",
  "B2C SaaS",
  "Education",
  "Healthcare",
];

interface Product {
  category: string;
  industry: string;
  image: string;
  name: string;
  slug: string;
  techs: { name: string }[];
}
const Page = () => {
  const [projects, setProjects] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Work");
  const [selectedIndustry, setSelectedIndustry] = useState("All Industries");

  useEffect(() => {
    async function fetchProjects() {
      const query = `*[_type == "product"]{
        category,
        industry,
        "image": image.asset->url,
        name,
        "slug": slug.current,
        techs[]{
          name
        }
      }`;
      const data = await sanityClient.fetch(query);
      setProjects(data);
    }
    fetchProjects();
  }, []);

  const filteredProjects = projects.filter(
    (project) =>
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      (selectedCategory === "All Work" ||
        project.category === selectedCategory) &&
      (selectedIndustry === "All Industries" ||
        project.industry === selectedIndustry)
  );

  return (
    <section className="w-full">
      <div className="md:px-28 px-6 pt-36 pb-16 text-white">
        <div className="flex flex-col justify-between gap-10 md:gap-48">
          <p className="text-white/80 font-medium">
          We work on products that matter.
          </p>
          <div className="flex justify-between flex-col md:flex-row gap-10">
            <div className="flex flex-col md:flex-row gap-5">
              <p className="flex items-end md:justify-center text-gray-300 text-sm">
                Categories
              </p>
              <div className="grid grid-cols-2 gap-4 gap-x-20 text-base font-medium">
                {industries.slice(1).map((industry, index) => (
                  <p
                    key={index + 1}
                    className="flex items-center gap-1 text-white/80 hover:text-white cursor-pointer"
                  >
                    <FiCheck />
                    {industry}
                  </p>
                ))}
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl md:text-end">
              Marketplace
            </h1>
          </div>
        </div>
      </div>

      <div className="rounded-t-[2rem] bg-white">
        <div className="relative flex py-16 md:px-16 px-6 gap-10">
          {/* Left Sidebar */}
          <aside className="hidden md:block w-1/5 sticky top-5 overflow-y-auto">
            <h2 className="text-lg font-semibold mb-4">Search</h2>
            <input
              type="text"
              placeholder="Search products..."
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
              {filteredProjects.map((project, i) => (
                <Link
                  href={`/products/${project.slug}`}
                  key={i}
                  className="relative group shadow-lg rounded-lg overflow-hidden"
                >
                  {/* Project Image with Shadow */}
                  <div className="relative">
                    <Image
                      src={project.image}
                      // src={'/assets/projects/indic.png'}
                      alt={project.name}
                      height={300}
                      width={600}
                      className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 shadow-2xl"></div>
                    {/* Shadow effect */}
                  </div>

                  {/* Overlay for Visibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-6 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Project Details (Show on Hover for larger screens) */}
                  <div className="absolute bottom-5 left-5 flex flex-col text-white opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                    <h2 className="text-2xl font-medium mb-2">
                      {project.name}
                    </h2>

                    <div className="hidden md:flex flex-wrap gap-2">
                      {project.techs.map((tech, i) => (
                        <p
                          className="text-xs font-medium bg-white/20 px-3 py-1 rounded-2xl whitespace-nowrap"
                          key={i}
                        >
                          {tech.name}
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

