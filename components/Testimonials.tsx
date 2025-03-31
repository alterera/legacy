"use client";

import React from "react";
import { EmblaOptionsType } from "embla-carousel";
import Review from "./embla/Review";
import "./embla.css";
// import GradientText from "./ui/gradient-text";

const OPTIONS: EmblaOptionsType = { loop: true };

const SLIDES = [
  {
    name: "Nipun Gupta",
    position: "Director, St. Vivekanand School",
    image: "/assets/testimonials/nipun.webp",
    review:
      "Working with Alterera is smooth and productive. They did really well with our last two projects, which is why we are giving them our next project too.",
  },
  {
    name: "Karimul Islam",
    position: "Founder, Al Haq Education",
    image: "/assets/testimonials/karimul.png",
    review:
      "Collaborating with Alterera, we are also getting new, innovative ideas that we could implement from our side to improve our business.",
  },
  {
    name: "Chandan Baruah",
    position: "CEO & Founder, RentnGo",
    image: "/assets/testimonials/chandan.png",
    review:
      "It's been 2 years with Alterera, and they consistently give us better results. Their innovation in design, content, and lead generation sets them apart.",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-white w-full py-10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-5 px-6 md:px-28">
        {/* Left Section: Text */}
        <div className="w-full md:w-1/2">
        <h1 className="my-5 font-medium text-sm">&#x2022; Client Testimonial</h1>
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
            <Review slides={SLIDES} options={OPTIONS} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
