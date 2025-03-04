"use client";

import { RetroGrid } from "@/components/magicui/retro-grid";
import React from "react";
import { BackgroundLines } from "./ui/background-lines";
import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";

const Collab = () => {
  return (
    <section className="relative w-full flex items-center justify-center text-black px-6 md:px-16 overflow-hidden bg-white">
      {/* RetroGrid Background */}
      <div className="absolute inset-0 flex items-center justify-center">
        <RetroGrid className="bg-slate-100" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center py-28 px-6 md:px-12">
        <BackgroundLines className="flex items-center justify-center w-full flex-col px-4">
          <p className="text-sm font-medium mb-2">Open for collaboration</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Book Now to Boost Your Business!
          </h2>
          <p className="text-sm max-w-2xl mb-6">
            Take the First Step Toward Success by Scheduling a Free Consultation
            Today.
          </p>
          <Link
            href="/get-started"
            aria-label="Get Started with our services"
            className="px-1 bg-[#192448] py-2 mb-16 rounded-full text-white flex items-center gap-1 hover:bg-[#202d57] transition-all duration-300 hover:scale-[1.02] z-10"
          >
           <p className="px-4">Get Started Today</p> 
            <span className="rounded-full p-2 bg-white text-[#192448]">
              <BsArrowRight size={20} />
            </span>
          </Link>
        </BackgroundLines>
      </div>
    </section>
  );
};

export default Collab;
