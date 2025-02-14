"use client";

import Link from "next/link";
import React, { useState } from "react";
import Image from "next/image";
import GradientText from "@/ui/GradientText";
import { IoIosArrowDown } from "react-icons/io";
import { RiMenu3Line } from "react-icons/ri";
import { IoMdClose } from "react-icons/io";

type NavItem = {
  label: string;
  link?: string;
  children?: NavItem[];
  iconImage?: string;
};

const navItems: NavItem[] = [
  {
    label: "Home",
    link: "/",
  },
  {
    label: "Services",
    link: "services",
    children: [
      {
        label: "AI Services",
        link: "ai-services",
      },
      {
        label: "App Development",
        link: "app-development",
      },
      {
        label: "Software Development",
        link: "software-development",
      },
      {
        label: "Web Development",
        link: "web-development",
      },
      {
        label: "Digital Marketing",
        link: "digital-marketing",
      },
      {
        label: "Creative Content Services",
        link: "creative-services",
      },
    ],
  },
  {
    label: "Portfolio",
    link: "portfolio",
  },
  {
    label: "About Us",
    link: "about-us",
  },
  {
    label: "Contact Us",
    link: "contact-us",
  },
];

const MobileNav = ({ isOpen }: { isOpen: boolean }) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const toggleDropdown = (label: string) => {
    setOpenDropdown(openDropdown === label ? null : label);
  };
  return (
    <div
      className={`fixed right-0 top-14 h-full w-full bg-white z-10 transition-transform duration-700 ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="h-full min-w-max bg-white px-3 py-4">
        <section className="flex flex-col gap-5 p-3 justify-start">
          <button className="h-fit bg-black px-4 py-2 rounded-md transition duration-700 hover:shadow-xl hover:scale-110">
            <GradientText
              colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
              animationSpeed={3}
              showBorder={false}
              className="font-bold"
            >
              GET STARTED
            </GradientText>
          </button>
          {navItems.map((d, i) => (
            <div key={i} className="flex flex-col">
              {/* Parent Menu */}
              <div
                className="flex items-center justify-between cursor-pointer font-bold text-base rounded-md shadow-[inset_0px_-1px_0px_0px_#e2e8f0] pb-1 pl-2"
                onClick={() => d.children && toggleDropdown(d.label)}
              >
                <Link href={d.link ?? "#"}>{d.label}</Link>
                {d.children && (
                  <IoIosArrowDown
                    className={`transition-all ${
                      openDropdown === d.label ? "rotate-180" : ""
                    }`}
                  />
                )}
              </div>

              {/* Dropdown Submenu */}
              {d.children && openDropdown === d.label && (
                <div className="flex flex-col min-w-max pt-1">
                  {d.children.map((cd, i) => (
                    <Link
                      key={i}
                      href={cd.link ?? "#"}
                      className="py-2 px-3 text-sm text-gray-700"
                    >
                      {cd.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  return (
    <>
      <nav className="sticky top-0 z-50 bg-white shadow-sm">
        {/* left side */}
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-4">
          <section className="flex items-center gap-[10vw]">
            <Link href="/">
              <Image
                src="/assets/logo/logo-b.svg"
                alt="logo"
                width={155}
                height={85}
                priority
              />
            </Link>

            {/* <MobileNav /> */}
            <div className="hidden md:flex items-center gap-4 transition-all">
              {navItems.map((d, i) => (
                <div
                  className="relative group px-4 py-3 transition-all"
                  key={i}
                >
                  {/* ✅ Wrap Text in <Link> Instead of Wrapping <p> */}
                  <Link
                    href={d.link ?? "#"}
                    className="flex items-center gap-1 cursor-pointer font-medium"
                  >
                    <span>{d.label}</span>
                    {d.children && (
                      <IoIosArrowDown className="rotate-180 transition-all group-hover:rotate-0" />
                    )}
                  </Link>

                  {/* ✅ Render Dropdown Only If Children Exist */}
                  {d.children && (
                    <div className="absolute left-0 top-10 hidden min-w-max flex-col gap-1 rounded-lg bg-white py-3 shadow-md transition-all group-hover:flex">
                      {d.children.map((cd, i) => (
                        <Link
                          href={cd.link ?? "#"}
                          className="flex cursor-pointer items-center py-1 pl-6 pr-8 font-normal"
                          key={i}
                        >
                          <span className="text-sm">{cd.label}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* right side */}
          <section className="hidden md:flex items-center gap-8">
            <button className="h-fit bg-black px-4 py-2 rounded-md transition duration-700 hover:shadow-xl hover:scale-110">
              <GradientText
                colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
                animationSpeed={3}
                showBorder={false}
                className="font-bold"
              >
                GET STARTED
              </GradientText>
            </button>
          </section>

          {/* Mobile Menu Toggle */}
          {isMobileMenuOpen ? (
            <IoMdClose
              className="text-3xl md:hidden cursor-pointer"
              onClick={() => setIsMobileMenuOpen(false)}
            />
          ) : (
            <RiMenu3Line
              className="text-3xl md:hidden cursor-pointer"
              onClick={() => setIsMobileMenuOpen(true)}
            />
          )}

          {/* Mobile Navigation */}
          <MobileNav isOpen={isMobileMenuOpen} />
        </div>
      </nav>
    </>
  );
};

export default Navbar;
