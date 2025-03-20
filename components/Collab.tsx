"use client";

import React from "react";
import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";
import GradientText from "./ui/gradient-text";

const Collab = () => {
  return (
    <section className="flex items-center justify-center text-black md:px-20 px-2 pt-2 overflow-hidden bg-white">
      {/* <Ripple /> */}
      <div
        className="flex flex-col items-center text-center py-28 w-full gap-3 rounded-t-xl bg-[#F5F5F5]"
        style={{
          backgroundImage: `url("/assets/rip.png")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* <p className="text-sm font-medium mb-2">Open for collaboration</p> */}
        <GradientText
          colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
        >
          • Open for collaboration
        </GradientText>
        <div className="flex flex-col items-center">
          <h2 className="text-3xl md:text-6xl font-medium mb-4 px-2">
            Book Now to Boost Your <br /> Business!
          </h2>
          <p className="text-sm max-w-2xl mb-6 px-3">
            Take the First Step Toward Success by Scheduling a Free Consultation
            Today.
          </p>
        </div>

        <Link
                href="/contact"
                aria-label="Get Started with our services"
                className="px-2 bg-[#192448] py-2 rounded-full transition-all duration-300 flex items-center gap-2 group"
              >
                <p className="pl-4 font-medium text-white">Let&apos;s Get Started</p>
                <span className="rounded-full p-2 bg-white group-hover:scale-[1.09] transition-all duration-300">
                  <BsArrowRight size={20} />
                </span>
              </Link>
      </div>
    </section>
  );
};

export default Collab;
