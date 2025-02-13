"use client";

import React from "react";
import { InfiniteMovingCards } from "@/ui/MovingCards";

const Testimonials = () => {
  return (
    <>
      <div className="mx-auto bg-white bg-opacity-95 pt-20 md:pt-36 flex flex-col gap-5">
        <h1 className="text-3xl md:text-4xl text-center">
          Our{" "}
          <span className="bg-[#163435] px-2 font-bold text-white">
            testimonials
          </span>
        </h1>

        <p className="text-center md:text-xl">
            Some of the reviews we received from our clients.
          </p>
      </div>

      <div className="mx-5 md:mx-36 rounded-md flex flex-col antialiased py-5 items-center justify-center relative overflow-hidden">
        <InfiniteMovingCards
          items={testimonials}
          direction="left"
          speed="slow"
        />
      </div>
    </>
  );
};

const testimonials = [
  {
    quote:
      "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness.",
    name: "Charles Dickens",
    title: "A Tale of Two Cities",
    star: 4
  },
  {
    quote:
      "To be, or not to be, that is the question: Whether 'tis nobler in the mind to suffer The slings and arrows of outrageous fortune.",
    name: "William Shakes",
    title: "Hamlet",
    star: 5
  },
  {
    quote: "All that we see or seem is but a dream within a dream.",
    name: "Edgar Allan Poe",
    title: "A Dream Within a Dream",
    star: 4
  },
  {
    quote:
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
    name: "Jane Austen",
    title: "Pride and Prejudice",
    star: 5
  },
  {
    quote:
      "Call me Ishmael. Some years ago—never mind how long precisely—having little or no money in my purse, and.",
    name: "Herman Melville",
    title: "Moby-Dick",
    star: 5
  },
];

export default Testimonials;
