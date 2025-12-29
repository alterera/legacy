"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { IoClose, IoChevronDown } from "react-icons/io5";
import Image from "next/image";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { AnimatedGradientText } from "./magicui/animated-gradient-text";

const components: { title: string; href: string; description: string }[] = [
  {
    title: "RentX - Rental Solution",
    href: "/products/rentx-complete-rental-solution",
    description:
      "Complete car rental business solution for rental agencies.",
  },
  {
    title: "Sociopro",
    href: "#",
    description:
      "Private social platform that helps to connect, create groups, run business.",
  },
  {
    title: "Academy ERP",
    href: "#",
    description: "Simplifying daily school operations efficiently.",
  },
  {
    title: "Leoflex 3",
    href: "#",
    description: "An online streaming service platform.",
  },
  {
    title: "Next CRM",
    href: "#",
    description: "Most advance and super fast system to manage your customers.",
  },
  {
    title: "View All ↗",
    href: "/products",
    description: "Visit marketplace and explore our all industry products.",
  },
];

const mobileMenu = [
  {
    title: "SaaS Development",
    url: "/services/saas-development",
    image: "/assets/icons/saas.svg",
    description: "Result driven SaaS solutions."
  },
  {
    title: "Web Development",
    url: "/services/web-development",
    image: "/assets/icons/web.jpg",
    description: "Dynamic content based websites."
  },
  {
    title: "App Development",
    url: "/services/app-development",
    image: "/assets/icons/app.jpg",
    description: "Cross platform mobile solutions."
  },
  {
    title: "DevOps Services",
    url: "/services/devops-solutions",
    image: "/assets/icons/devops.svg",
    description: "Scalable secure cloud architecture."
  },
];

export function Nav() {
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const toggleServicesDropdown = () => setIsServicesOpen(!isServicesOpen);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (!isMobileMenuOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };

  // Handle scroll to hide/show navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY - lastScrollY > 10) {
        // Scroll down
        setIsVisible(false);
      } else if (lastScrollY - window.scrollY > 10) {
        // Scroll up
        setIsVisible(true);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);


  const navBg = lastScrollY === 0 ? "bg-transparent text-white" : "bg-white text-black shadow-md";

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full h-16 md:h-20 flex px-6 md:px-28 py-5 justify-between items-center z-50 transition-all duration-300",
        navBg,
        !isVisible ? "-translate-y-full" : "translate-y-0"
      )}
    >
      <Link href={"/"}>
        <Image
          src={lastScrollY === 0 ? "/logo-white.svg" : "/logo-black.svg"}
          height={300}
          width={200}
          alt="logo"
          className="h-[200px] w-[150px] md:w-[200px] md:h-[300px]"
        />
      </Link>

      {/* Desktop Navigation Menu */}
      <NavigationMenu className="hidden md:flex">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link
                href="/"
                className={cn(
                  navigationMenuTriggerStyle(),
                  lastScrollY === 0 ? "text-white" : "text-black"
                )}
              >
                Home
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger
              className={cn(
                navigationMenuTriggerStyle(),
                lastScrollY === 0 ? "text-white" : "text-black"
              )}
            >
              Services
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                <li className="row-span-3">
                  <NavigationMenuLink asChild>
                    <Link
                      className="flex h-full w-full select-none flex-col text-white font-semibold justify-end rounded-md bg-gradient-to-t from-fuchsia-500 via-red-600 to-orange-400 p-6 no-underline outline-none focus:shadow-md"
                      href="/services/saas-development"
                    >
                      SaaS Development
                      <p className="text-sm font-light text-white leading-tight text-muted-foreground">
                      We deliver scalable, dependable, and result-driven SaaS solutions.
                      </p>
                    </Link>
                  </NavigationMenuLink>
                </li>
                <ListItem
                  href="/services/web-development"
                  title="Web Development"
                >
                  We build fully dynamic websites with full control in your
                  hands.
                </ListItem>
                <ListItem
                  href="/services/app-development"
                  title="App Development"
                >
                  We build high-performance, cross-platform mobile apps.
                </ListItem>
                <ListItem
                  href="/services/devops-solutions"
                  title="DevOps Solutions"
                >
                  We help businesses deploy, manage, and optimise softwares.
                </ListItem>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger
              className={cn(
                navigationMenuTriggerStyle(),
                lastScrollY === 0 ? "text-white" : "text-black"
              )}
            >
              Products
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                {components.map((component) => (
                  <ListItem
                    key={component.title}
                    title={component.title}
                    href={component.href}
                  >
                    {component.description}
                  </ListItem>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link
                href="/portfolio"
                className={cn(
                  navigationMenuTriggerStyle(),
                  lastScrollY === 0 ? "text-white" : "text-black"
                )}
              >
                Portfolio
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link
                href="/blogs"
                className={cn(
                  navigationMenuTriggerStyle(),
                  lastScrollY === 0 ? "text-white" : "text-black"
                )}
              >
                Blogs
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link
                href="/contact"
                className={cn(
                  navigationMenuTriggerStyle(),
                  lastScrollY === 0 ? "text-white" : "text-black"
                )}
              >
                Contact
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>

      <div className="flex items-center gap-4 text-black">
        <Link href="/get-quote">
          <button className="text-sm bg-[#192448] px-3 py-2 text-white rounded-lg font-medium">Get Quote</button>
        </Link>

        {/* Mobile Menu Icon */}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden focus:outline-none"
        >
          <Image src={"/assets/menu.png"} height={25} width={25} alt="menu" />
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`fixed top-0 right-0 h-screen w-full bg-white transform ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-300 ease-in-out z-50 md:hidden`}
      >
        {/* Logo + Close Button */}
        <div className="flex items-center justify-between px-6 py-5 bg-white">
          <Link href="/">
            <Image src="/logo-black.svg" height={80} width={160} alt="Logo" />
          </Link>
          <div className="group relative mx-auto flex items-center justify-center rounded-full px-2 py-1 shadow-[inset_0_-8px_10px_#8fdfff1f] transition-shadow duration-500 ease-out hover:shadow-[inset_0_-5px_10px_#8fdfff3f] ">
      <span
        className={cn(
          "absolute inset-0 block h-full w-full animate-gradient rounded-[inherit] bg-gradient-to-r from-[#ffaa40]/50 via-[#9c40ff]/50 to-[#ffaa40]/50 bg-[length:300%_100%] p-[1px]",
        )}
        style={{
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "destination-out",
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "subtract",
          WebkitClipPath: "padding-box",
        }}
      />
      <AnimatedGradientText className="text-xs font-medium">
        New Launch
      </AnimatedGradientText>
    </div>
          <button onClick={toggleMobileMenu} className="text-gray-700">
            <IoClose size={28} className="hover:rotate-45 transition-all duration-75"/>
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col px-6 py-4 text-gray-900 bg-white">
          <Link href="/" className="py-5 font-medium" onClick={toggleMobileMenu}>
            Home
          </Link>
          <hr />

          {/* Services Dropdown */}
          <button
            onClick={toggleServicesDropdown}
            className="flex justify-between items-center w-full py-5 focus:outline-none"
          >
            <span className="font-medium">Services</span>
            <IoChevronDown
              size={20}
              className={`transition-transform ${isServicesOpen ? "rotate-180" : ""}`}
            />
          </button>

          {isServicesOpen && (
            <div className="pl-2 flex flex-col text-sm text-gray-700 bg-white">
              {mobileMenu.map((menu, i) => (
              <Link
                href={menu.url}
                className="pb-5 flex items-center gap-2"
                onClick={toggleMobileMenu}
                key={i}
              >
                <Image
                  src={menu.image}
                  height={40}
                  width={40}
                  alt={menu.url}
                  className="aspect-square rounded-md"
                />
                <div>
                  <h1 className="font-medium">{menu.title}</h1>
                  <p className="text-xs">{menu.description}</p>
                </div>
              </Link>
              ))}
            </div>
          )}
          <hr />

          <Link href="/products" className="py-5 font-medium" onClick={toggleMobileMenu}>
            Products
          </Link>
          <hr />
          <Link href="/portfolio " className="py-5 font-medium" onClick={toggleMobileMenu}>
            Portfolio
          </Link>
          <hr />
          <Link href="/blogs " className="py-5 font-medium" onClick={toggleMobileMenu}>
            Blogs
          </Link>
          <hr />
          <Link href="/contact" className="py-5 font-medium" onClick={toggleMobileMenu}>
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          ref={ref}
          href={props.href ?? "#"}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 text-black leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
