import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const sections = [
  {
    id: "app-development",
    title: "App Development",
    content:
      "With expertise in both iOS and Android platforms, we specialize in creating innovative and intuitive mobile applications. Our App development services empower businesses to engage their customers and drive growth in the ever-evolving mobile landscape.",
    image: "/assets/services/s-1.avif",
    button1: "Learn More",
    button2: "Get Started",
  },
  {
    id: "web-development",
    title: "Web Development",
    content:
      "We build robust, scalable, and high-performance web applications tailored to your business needs. Our solutions ensure seamless user experience and modern UI/UX design.",
    image: "/assets/services/s-2.avif",
    button1: "See Projects",
    button2: "Contact Us",
  },
  {
    id: "ai-services",
    title: "AI Services",
    content:
      "Harness the power of Artificial Intelligence to automate processes, gain insights, and improve efficiency. Our AI solutions help businesses stay ahead of the curve.",
    image: "/assets/services/s-1.avif",
    button1: "Explore AI",
    button2: "Request Demo",
  },
];

const StickyReveal = () => {
  const [currentImage, setCurrentImage] = useState(sections[0].image);
  const [activeSection, setActiveSection] = useState(sections[0].id);
  const sectionRefs = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      sectionRefs.current.forEach((section, index) => {
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top < window.innerHeight / 2 && rect.bottom > window.innerHeight / 2) {
            setCurrentImage(sections[index].image);
            setActiveSection(sections[index].id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="sticky top-24 w-full bg-red-700 mx-auto px-4">
      {/* Active Section Menu */}
      <div className=" bg-red-200  flex justify-center gap-4 rounded-lg">
        {sections.map((section) => (
          <button
            key={section.id}
            className={`px-4 py-2 rounded-lg transition-colors duration-300 ${
              activeSection === section.id ? "bg-blue-600 text-white" : "bg-gray-200 text-black"
            }`}
            onClick={() => {
              const targetSection = sectionRefs.current.find((ref) => ref.id === section.id);
              if (targetSection) {
                targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }}
          >
            {section.title}
          </button>
        ))}
      </div>
      

      <div className="relative flex flex-col md:flex-row gap-8 mt-8">
        {/* Left Section - Sticky Image for Desktop */}
        <div className="hidden md:flex md:sticky top-24 h-[400px] justify-center items-center">
          <motion.img
            key={currentImage} // Triggers re-render & animation
            src={currentImage}
            alt="Section Image"
            className="max-w-full h-auto object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
        </div>

        {/* Right Section - Scrollable Content */}
        <div className="md:w-2/3 w-full flex flex-col gap-12">
          {sections.map((section, index) => (
            <div
              key={section.id}
              ref={(el) => (sectionRefs.current[index] = el)}
              id={section.id}
              className="min-h-[80vh] flex flex-col justify-center"
            >
              {/* Title for Mobile */}
              <h2 className="text-3xl text-center font-bold md:text-start md:hidden mb-4">{section.title}</h2>
              {/* Image for Mobile */}
              <div className="md:hidden mb-4">
                <img src={section.image} alt="Section Image" className="w-full h-auto object-cover" />
              </div>
              {/* Title for Desktop */}
              <h2 className="text-3xl font-bold hidden md:block">{section.title}</h2>
              <p className="text-xl mt-4">{section.content}</p>
              <div className="mt-4 flex gap-4">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">{section.button1}</button>
                <button className="px-4 py-2 bg-gray-300 text-black rounded-lg">{section.button2}</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StickyReveal;
