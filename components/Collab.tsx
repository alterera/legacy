"use client";

import React from "react";
import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";

const Collab = () => {
  return (
    <section className="w-full flex items-center justify-center text-black px-2 pt-2 overflow-hidden bg-white">
      <div className="flex flex-col items-center text-center py-28 w-full gap-3 rounded-t-md bg-gray-300">
        <p className="text-sm font-medium mb-2">Open for collaboration</p>
        <div className="flex flex-col items-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Book Now to Boost Your Business!
          </h2>
          <p className="text-sm max-w-2xl mb-6">
            Take the First Step Toward Success by Scheduling a Free Consultation
            Today.
          </p>
        </div>

        <Link
          href="/get-started"
          aria-label="Get Started with our services"
          className="px-1 bg-[#192448] py-2 rounded-full text-white flex items-center gap-1 hover:bg-[#202d57] transition-all duration-300 hover:scale-[1.02] z-10"
        >
          <p className="px-4">Get Started Today</p>
          <span className="rounded-full p-2 bg-white text-[#192448]">
            <BsArrowRight size={20} />
          </span>
        </Link>
      </div>
    </section>
  );
};

export default Collab;
