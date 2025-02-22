import Image from "next/image";

import { AspectRatio } from "@/components/ui/aspect-ratio";
import Magnet from "./ui/magnet";

import React from "react";

const Careers = () => {
  return (
    <>
      <section className="hidden md:block relative">
        <div className="relative group overflow-hidden">
          <AspectRatio ratio={21 / 9} className="bg-muted">
            <Image
              src="/assets/team.jpg"
              alt="Photo by Drew Beamer"
              fill
              className="h-full w-full rounded-md object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </AspectRatio>
          <div className="absolute inset-0 flex flex-col items-center justify-start py-10 text-white text-center opacity-100">
            <h2 className="text-4xl font-bold pb-3">
              Discover Career Opportunities
            </h2>
            <Magnet padding={50} disabled={false} magnetStrength={10}>
              <button className="px-8 py-5 rounded-full bg-red-100">
                <p className="text-black text-lg">View Openings</p>
              </button>
            </Magnet>
          </div>
        </div>
      </section>
    </>
  );
};

export default Careers;
