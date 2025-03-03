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
              className="h-full w-full rounded-md object-cover"
            />
          </AspectRatio>
          <div className="absolute inset-0 flex flex-col items-center justify-start py-10 text-white text-center opacity-100">
            <h2 className="text-4xl font-bold py-5">
              Discover Career Opportunities
            </h2>
            <Magnet padding={100} disabled={false} magnetStrength={10}>
              <button className="px-6 py-3 rounded-full bg-white hover:bg-red-500">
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
