"use client";

import React from "react";
import { InfiniteMovingCards } from "@/ui/MovingCards";

const testimonials = [
  {
    quote: "It was the best of times, it was the worst of times...",
    name: "Charles Dickens",
    title: "A Tale of Two Cities",
    star: 4,
  },
  {
    quote: "To be, or not to be, that is the question...",
    name: "William Shakespeare",
    title: "Hamlet",
    star: 5,
  },
  {
    quote: "All that we see or seem is but a dream within a dream.",
    name: "Edgar Allan Poe",
    title: "A Dream Within a Dream",
    star: 4,
  },
  {
    quote: "It is a truth universally acknowledged...",
    name: "Jane Austen",
    title: "Pride and Prejudice",
    star: 5,
  },
  {
    quote: "Call me Ishmael. Some years ago...",
    name: "Herman Melville",
    title: "Moby-Dick",
    star: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 bg-white bg-opacity-95 pt-20 md:pt-36">
      {/* Heading Section */}
      <div className="flex flex-col gap-4 md:gap-8 text-center">
        <h1 className="text-3xl md:text-4xl font-bold">
          Our{" "}
          <span className="bg-[#163435] px-2 text-white">testimonials</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-700">
          Some of the reviews we received from our clients.
        </p>
      </div>

      {/* Testimonial Cards */}
      <div className="w-full flex justify-center md:mt-5">
        <InfiniteMovingCards items={testimonials} direction="left" speed="slow" />
      </div>
    </section>
  );
};

export default Testimonials;
