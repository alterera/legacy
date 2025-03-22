"use client";

import React from "react";
import GradientText from "./ui/gradient-text";
// import Autoplay from "embla-carousel-autoplay";
import { BsArrowRight } from "react-icons/bs";
import Link from "next/link";
import AboutCarousel from "./embla/About";
import { EmblaOptionsType } from "embla-carousel";
import "./embla/about.css";

const OPTIONS: EmblaOptionsType = { loop: true};
const SLIDES = [
  {
    image: "/assets/anime.svg",
    title: "The Minds Behind Alterera",
    description:
      "Get to know the passionate minds driving our success. At Alterera, we combine creativity, innovation, and technical expertise to transform your vision into reality.",
    link: "/about",
  },
  {
    image: "/assets/desktop.png",
    title: "Ship Fast, Smile Last",
    description:
      "At the heart of our philosophy is the belief that speed and satisfaction go hand in hand. With a relentless focus on efficiency, we prioritize delivering high-quality solutions at an accelerated pace.",
    link: "/contact",
  },
  {
    image: "/assets/bg-3.png",
    title: "Clarity Through Complexity",
    description:
      "At Alterera, we see complexity as an opportunity for innovation. With every challenge, we craft precise, streamlined solutions that turn the intricate into the intuitive, delivering results that are both powerful and clear.",
    link: "/portfolio",
  },
];

const About = () => {
  return (
    <>
      <section className="w-full rounded-t-[2rem] px-6 md:px-28 pt-5 md:pt-10 bg-white pb-16">
        <div className="flex flex-col md:flex-row gap-10 w-full">
          <div className="flex flex-col justify-between items-start md:w-1/2">
            <div className="flex flex-col gap-5">
              <span className="py-5 font-medium text-sm">
                &#x2022; About Us
              </span>
              <h1 className="text-3xl md:text-4xl font-medium">
                Your Vision, Our Mission - Crafting Personalized Solutions for
                Lasting Success.
              </h1>

              <p className="text-[#6B6B6B] md:w-[70%]">
                Experience the difference with our human-centered approach,
                designed to put your needs first. Click below to learn more
                about how we can support you on your journey.
              </p>
              <Link
                href="/about"
                className="p-2 bg-[#16244B] mb-16 rounded-full flex items-center gap-2 hover:bg-[#1b2a52] text-white text-sm font-medium transition-all duration-300 w-fit group"
              >
                <p className="px-2">Learn More</p>
                <span className="rounded-full p-2 bg-white text-[#192448] group-hover:scale-[1.15] transition-all duration-300">
                  <BsArrowRight size={20} />
                </span>
              </Link>
            </div>

            <div className="relative flex h-[300px] md:h-[500px] w-full overflow-hidden rounded-2xl border flex-col items-center justify-center">
              <video
                className="absolute top-0 left-0 w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="/assets/videos/test.mp4" type="video/mp4" />
              </video>

              <h1 className="z-10 whitespace-pre-wrap text-center text-5xl font-medium tracking-tighter">
                <GradientText
                  colors={[
                    "#40ffaa",
                    "#4079ff",
                    "#40ffaa",
                    "#4079ff",
                    "#40ffaa",
                  ]}
                >
                  Tech
                </GradientText>
              </h1>
            </div>
          </div>

          <div className="flex flex-col justify-between md:w-1/2">
            <p className="md:pt-20 text-[#6B6B6B]">
              Our dedicated team blends expertise with empathy, delivering
              top-quality products and services. We are committed to empowering
              everyone we collaborate with, turning obstacles into opportunities
              for growth and lasting success.
            </p>
            <AboutCarousel slides={SLIDES} options={OPTIONS} />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
