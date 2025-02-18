import Image from "next/image"
 
import { AspectRatio } from "@/components/ui/aspect-ratio"

import React from 'react'

const Careers = () => {
  return (
    <>
    <section className="hidden md:block relative">

    <div className="relative group overflow-hidden rounded-md">
        <AspectRatio ratio={16 / 9} className="bg-muted">
          {/* Image with Zoom-out Effect on Hover */}
          <Image
            src="/assets/team.jpg"
            alt="Photo by Drew Beamer"
            fill
            className="h-full w-full rounded-md object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </AspectRatio>
        <div className="absolute inset-0 flex flex-col items-center justify-start py-10 text-white text-center opacity-100">
          <h2 className="text-2xl font-bold mb-3">Join Our Team</h2>
          <button className="px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-md text-white">
            Explore Careers
          </button>
        </div>
        </div>
        
    </section>
    </>
  )
}

export default Careers