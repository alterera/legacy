"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";


const sections = [
  {
    id: "ai-services",
    label: "AI Services",
    title: "AI Services",
    content:
      "Harness the power of Artificial Intelligence to automate processes, gain insights, and improve efficiency. Our AI solutions help businesses stay ahead of the curve.",
    image: "/assets/services/s-1.avif",
    button1: "Explore AI",
    button2: "Request Demo",
  },
  {
    id: "saas-development",
    label: "SaaS Development",
    title: "SaaS Development",
    content:
      "Our SaaS projects, featuring scalable web applications, intuitive mobile solutions, and data-driven platforms. Each project is designed for performance, reliability, and seamless user experience, helping businesses grow and innovate.",
    image: "/assets/services/s-1.avif",
    button1: "Learn More",
    button2: "Get Started",
  },
  {
    id: "web-development",
    label: "Web Development",
    title: "Web Development",
    content:
      "Explore our latest projects showcasing web development, mobile applications, and data visualization solutions.",
    image: "/assets/services/s-2.avif",
    button1: "See Projects",
    button2: "Contact Us",
  },
  {
    id: "app-development",
    label: "App Development",
    title: "App Development",
    content:
      "Explore our latest projects showcasing web development, mobile applications, and data visualization solutions.",
    image: "/assets/services/s-2.avif",
    button1: "Explore More",
    button2: "Request Demo",
  },
  {
    id: "digital-marketing",
    label: "Digital Marketing",
    title: "Digital Marketing",
    content:
      "Explore our latest projects showcasing web development, mobile applications, and data visualization solutions.",
    image: "/assets/services/s-2.avif",
    button1: "Explore More",
    button2: "Request Demo",
  },
];

const Services = () => {
  const [activeSection, setActiveSection] = useState(sections[0].id);
  const [currentImage, setCurrentImage] = useState(sections[0].image);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const menuRef = useRef<HTMLDivElement>(null);
  const [isTitleSticky, setIsTitleSticky] = useState(true);
  const firstSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
            const sectionIndex = sections.findIndex(
              (section) => section.id === entry.target.id
            );
            setCurrentImage(sections[sectionIndex].image);
          }
        });
      },
      { threshold: 0.6 }
    );

    Object.values(sectionRefs.current).forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && window.scrollY === 0) return;
    if (menuRef.current) {
      const activeButton = menuRef.current.querySelector(
        `button[data-id="${activeSection}"]`
      );
      if (activeButton) {
        activeButton.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
      }
    }
  }, [activeSection]);

  const scrollToSection = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // const scrollMenu = (scrollOffset) => {
  //   if (menuRef.current) {
  //     menuRef.current.scrollBy({
  //       left: scrollOffset,
  //       behavior: "smooth",
  //     });
  //   }
  // };

  useEffect(() => {
    const handleScroll = () => {
      if (!firstSectionRef.current) return;
      const rect = firstSectionRef.current.getBoundingClientRect();

      // If the first section has reached the top of the viewport, remove sticky h1
      setIsTitleSticky(rect.top > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-12 pt-10">
      {/* Sticky Header */}
      <div className="sticky top-14 md:top-20 bg-white bg-opacity-95 z-40 pt-2">
        <div className={`${isTitleSticky ? "block" : "hidden"}`} >
          <h1 className="text-3xl md:text-5xl text-center pb-5">
            The{" "}
            <span className="bg-[#163435] px-2 font-bold text-white">
              services
            </span>{" "}
            we <span className="font-bold">offer</span>
          </h1>
        </div>

        {/* Carousel Menu */}
        <div className="md:flex justify-center">
          {/* <div className="relative"> */}
            {/* Carousel Container */}
            <div
              ref={menuRef}
              className="flex overflow-x-auto scroll-smooth snap-x snap-mandatory gap-4 px-4 py-2"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {sections.map((section) => (
                <button
                  key={section.id}
                  data-id={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm transition-colors duration-300 ${
                    activeSection === section.id
                      ? "bg-black text-white"
                      : "bg-gray-200 text-black"
                  }`}
                >
                  {section.label}
                </button>
              ))}
            </div>
          {/* </div> */}
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-col md:flex-row">
        {/* Sticky Image for Desktop */}
        <div className="hidden md:flex md:sticky top-32 h-[80vh] w-full max-w-xl justify-center items-center">
          <motion.img
            key={currentImage}
            src={currentImage}
            alt="Section Image"
            className="max-w-full h-full object-contain"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          />
        </div>

        {/* Scrollable Content */}
        <div className="md:w-2/3 w-full flex flex-col gap-12" ref={firstSectionRef}>
          {sections.map((section, index) => (
            <div
              key={section.id}
              ref={(el) => {
                sectionRefs.current[index] = el;
              }}
              id={section.id}
              className="min-h-[80vh] flex flex-col justify-center items-center md:items-start"
            >
              {/* Title for Mobile */}
              <h2 className="text-3xl text-center font-bold md:hidden mb-4 pt-10">
                {section.title}
              </h2>
              {/* Image for Mobile */}
              <div className="md:hidden w-full max-w-md mb-4">
                <Image
                  src={section.image}
                  alt="Section Image"
                  className="w-full h-auto object-contain"
                  width={100}
                  height={50}
                />
              </div>
              {/* Title for Desktop */}
              <h2 className="text-3xl font-bold hidden md:block">
                {section.title}
              </h2>
              <p className="text-xl mt-4 text-center md:text-left">
                {section.content}
              </p>
              <div className="mt-4 flex gap-4 justify-center md:justify-start">
                <button className="px-4 py-2 bg-black text-white rounded-lg">
                  {section.button1}
                </button>
                <button className="px-4 py-2 bg-gray-300 text-black rounded-lg">
                  {section.button2}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
