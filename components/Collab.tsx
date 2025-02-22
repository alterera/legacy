"use client";

import { RetroGrid } from "@/components/magicui/retro-grid";
import React from "react";
import { BackgroundLines } from "./ui/background-lines";

const Collab = () => {
  return (
    <section className="relative w-full flex items-center justify-center text-black px-6 md:px-16 overflow-hidden bg-[#E7EBF3]">
      
      {/* RetroGrid Background */}
      <div className="absolute inset-0 flex items-center justify-center">
        <RetroGrid className="bg-slate-100" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center py-28 px-6 md:px-12">
      <BackgroundLines className="flex items-center justify-center w-full flex-col px-4">
        <p className="text-lg md:text-xl font-medium mb-2">Open for collaboration</p>
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Book Now to Boost Your Business!
        </h2>
        <p className="text-base md:text-lg max-w-2xl mb-6">
          Take the First Step Toward Success by Scheduling a Free Consultation Today.
        </p>
        <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-lg font-medium">
          Get Started Today!
        </button>
        </BackgroundLines>
      </div>
    </section>
  );
};

export default Collab;
