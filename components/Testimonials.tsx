"use client";

import React from "react";
import { EmblaOptionsType } from "embla-carousel";
import Review from "./embla/Review";
import "./embla.css";
import GradientText from "./ui/gradient-text";
import Image from "next/image";

const OPTIONS: EmblaOptionsType = { loop: true };

const SLIDES = [
  {
    name: "John Doe",
    position: "CEO, TechCorp",
    image: "/assets/desktop.png",
    review:
      "The team delivered exceptional results. The app was built on time.",
  },
  {
    name: "Sarah Lee",
    position: "Product Manager, SaaSify",
    image: "/assets/desktop.png",
    review:
      "Amazing experience working with Alterera. They provided seamless server solutions.",
  },
  {
    name: "Michael Smith",
    position: "Founder, StartupX",
    image: "/assets/desktop.png",
    review:
      "Highly professional and reliable. Their SaaS platform boosted our efficiency by 40%.",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-white w-full py-10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 px-6 md:px-28">
        {/* Left Section: Text */}
        <div className="w-full md:w-1/2">
          <h1 className="my-2 pt-5">
            <GradientText
              colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
            >
              &#x2022; TESTIMONIAL
            </GradientText>
          </h1>
          <h1 className="text-[56px] leading-[1.1] tracking-[-0.02em] sm:max-w-[50%]">
            What Our Clients Say About Us
          </h1>
          <p className="pt-5">
            We craft innovative technology solutions that bring your ideas to
            life. From custom software to seamless platforms, we focus on
            creating tools that work for you and your users.
          </p>
        </div>

        {/* Right Section: Carousel */}
        <div className="w-full md:w-1/2">
          <div className="rounded-3xl overflow-hidden border relative">
            <Image
              src={"/assets/icons/quote.png"}
              height={60}
              width={60}
              alt="quote-ic"
              className="absolute top-36 md:top-40 left-2 md:left-5 opacity-20 h-[40px] w-[40px] md:h-16 md:w-16"
            />
            <Review slides={SLIDES} options={OPTIONS} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
