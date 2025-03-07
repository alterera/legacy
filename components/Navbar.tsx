"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { IoMenu, IoClose } from "react-icons/io5";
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
import { Button } from "./ui/button";

const components: { title: string; href: string; description: string }[] = [
  {
    title: "Locus Pro",
    href: "#",
    description:
      "Real estate directory to list, connect, close sales or rentals easily.",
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
    title: "Fastmart",
    href: "#",
    description: "Multi-vendor online business solution.",
  },
];

export function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 1); // Change state when scrolled past 50px
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full h-16 flex px-6 md:px-28 py-5 justify-between items-center z-50 transition-all duration-300",
        isScrolled
          ? "bg-[#F4FAFF]/10 backdrop-blur-lg shadow-md" // Blurred background on scroll
          : "bg-transparent"
      )}
    >
      <Link href={'/'}>
      <Image
        src={isScrolled ? "/assets/logo/logo-b.svg" : "/assets/logo/logo-w.svg"}
        height={300}
        width={150}
        alt="logo"
        />
      </Link>

      {/* Desktop Navigation Menu */}
      <NavigationMenu className="hidden md:flex">
        <NavigationMenuList>
          <NavigationMenuItem>
            <Link href="/" legacyBehavior passHref>
              <NavigationMenuLink
                className={cn(
                  navigationMenuTriggerStyle(),
                  isScrolled ? "text-black" : "text-white"
                )}
              >
                Home
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger
              className={cn(
                navigationMenuTriggerStyle(),
                isScrolled ? "text-black" : "text-white"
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
                        We provide scalable, reliable, and user focused SaaS
                        solutions.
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
                  href="/services/devops-services"
                  title="DevOps Services"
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
                isScrolled ? "text-black" : "text-white"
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
            <Link href="/portfolio" legacyBehavior passHref>
              <NavigationMenuLink
                className={cn(
                  navigationMenuTriggerStyle(),
                  isScrolled ? "text-black" : "text-white"
                )}
              >
                Portfolio
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/contact" legacyBehavior passHref>
              <NavigationMenuLink
                className={cn(
                  navigationMenuTriggerStyle(),
                  isScrolled ? "text-black" : "text-white"
                )}
              >
                Contact Us
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>

      <div className="flex items-center gap-4">
        <Link href="/get-quote">
          <Button variant="outline">Get Quote</Button>
        </Link>

        {/* Mobile Menu Icon */}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden text-white focus:outline-none"
        >
          {isMobileMenuOpen ? <IoClose size={24} /> : <IoMenu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`fixed top-16 right-0 h-full w-full bg-white transform ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-300 ease-in-out z-40 md:hidden`}
      >
        <div className="flex flex-col text-black px-6 py-4 gap-5">
          <Link href={"/"}>Home</Link>
          <Link href={"/services"}>Services</Link>
          <Link href={"/products"}>Products</Link>
          <Link href={"portfolio"}>Portfolio</Link>
          <Link href={"/contact"}>Contact Us</Link>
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
          href={props.href ?? "#"} // ✅ Ensures href is always valid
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

