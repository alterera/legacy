"use client";

import React from "react";
import GradientText from "./ui/gradient-text";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Ripple } from "@/components/magicui/ripple";

const About = () => {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );
  return (
    <>
      <section className="flex flex-col gap-5 md:flex-row px-6 md:px-16 pt-10 bg-[#F4FAFF] pb-16 rounded-t-3xl">
        <div className="flex flex-col justify-between">
          <div className="flex flex-col items-start">
            <h1>
              <GradientText
                colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
              >
                ABOUT US
              </GradientText>
            </h1>

            {/* <h1 className="mb-2">ABOUT US</h1> */}
            <h1 className="text-4xl font-medium">
              Focused On Your Goals We Provide Innovative And Personalized
              Solutions For Success.
            </h1>

            <p className="mt-5">
              Discover the difference with our human-centered approach. Click
              below to learn more about how we can support you on your journey.
            </p>
            <button className="mt-5 px-8 py-4 bg-blue-950 rounded-full text-white">
              Click Here
            </button>
          </div>
          <div className="relative flex h-[400px] w-full overflow-hidden rounded-lg bg-[#F4FAFF] border flex-col items-center justify-center">
            {/* Code */}
            <h1 className="z-10 whitespace-pre-wrap text-center text-5xl font-medium tracking-tighter">
            <GradientText
                colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
              >
                Tech
              </GradientText>
            </h1>
            <Ripple />
          </div>
        </div>
        <div className="flex flex-col justify-between gap-5">
          <div className="flex flex-col">
            <p className="md:text-end pt-8">
              Our team of skilled professionals combines expertise with
              compassion, ensuring the highest quality of products and services.
              We strive to empower every individual who works with us,
              transforming challenges into opportunities for growth and success.
            </p>
          </div>

          <div>
            <Carousel plugins={[plugin.current]}>
              <CarouselContent>
                <CarouselItem>
                  <video
                    autoPlay
                    loop
                    src="/assets/videos/about-l.mp4"
                    className="rounded-2xl"
                  ></video>
                </CarouselItem>
              </CarouselContent>
            </Carousel>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
