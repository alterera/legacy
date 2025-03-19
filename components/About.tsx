"use client";

import React from "react";
import GradientText from "./ui/gradient-text";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { BsArrowRight } from "react-icons/bs";
import Link from "next/link";

const slides = [
  {
    image: "/assets/bg-3.png",
    title: "Meet Our Team",
    description:
      "Meet the passionate minds behind our success. At Alterera, our team is a blend of creativity, innovation, and technical expertise, committed to transforming your vision into reality.",
    link: "/services",
  },
  {
    image: "/assets/desktop.png",
    title: "Happy Devs. Happy Clients",
    description:
      "We believe that great work comes from happy minds. At Alterera, our developers thrive in an environment of creativity and collaboration, which translates into exceptional results for our clients.",
    link: "/team",
  },
  {
    image: "/assets/bg-3.png",
    title: "We Embrace Complexity",
    description:
      "At Alterera, we thrive on tackling challenging projects that require innovative thinking and technical mastery. From intricate software solutions to unique business demands, we transform complexity into elegant, user-friendly results.",
    link: "/success-stories",
  },
];

const About = () => {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );
  return (
    <>
      <section className="w-full rounded-t-[2rem] px-6 md:px-28 pt-5 md:pt-10 bg-white pb-16">
        <div className="flex flex-col md:flex-row gap-10 w-full">
          <div className="flex flex-col justify-between items-start md:w-1/2">
            <div className="flex flex-col gap-5">
              <h1 className="my-2 pt-5">
                <GradientText
                  colors={[
                    "#40ffaa",
                    "#4079ff",
                    "#40ffaa",
                    "#4079ff",
                    "#40ffaa",
                  ]}
                >
                  &#x2022; ABOUT US
                </GradientText>
              </h1>

              <h1 className="text-3xl md:text-4xl font-medium">
                Focused On Your Goals We Provide Innovative And Personalized
                Solutions For Success.
              </h1>

              <p className="text-[#6B6B6B]">
                Discover the difference with our human-centered approach. Click
                below to learn more about how we can support you on your
                journey.
              </p>
              <Link
                href="/about"
                className="p-2 bg-[#16244B] mb-16 rounded-full flex items-center gap-2 hover:bg-[#1b2a52] text-white text-sm font-medium transition-all duration-300 w-fit group"
              >
                <p className="px-2">View More</p>
                <span className="rounded-full p-2 bg-white text-[#192448] group-hover:scale-[1.15] transition-all duration-300">
                  <BsArrowRight size={20} />
                </span>
              </Link>
            </div>

            <div className="relative flex h-[300px] md:h-[500px] w-full overflow-hidden rounded-2xl border flex-col items-center justify-center">
              <video
                className="absolute top-0 left-0 w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="/assets/videos/test.mp4" type="video/mp4" />
              </video>

              <h1 className="z-10 whitespace-pre-wrap text-center text-5xl font-medium tracking-tighter">
                <GradientText
                  colors={[
                    "#40ffaa",
                    "#4079ff",
                    "#40ffaa",
                    "#4079ff",
                    "#40ffaa",
                  ]}
                >
                  Tech
                </GradientText>
              </h1>
            </div>
          </div>

          <div className="flex flex-col justify-between md:w-1/2">
            <p className="md:pt-20 text-[#6B6B6B]">
              Our team of skilled professionals combines expertise with
              compassion, ensuring the highest quality of products and services.
              We strive to empower every individual who works with us,
              transforming challenges into opportunities for growth and success.
            </p>

            <div className="flex flex-col justify-between pt-8">
              <Carousel plugins={[plugin.current]}>
                <CarouselContent>
                  {slides.map((slide) => (
                    <CarouselItem key={slide.link}>
                      <div
                        className="relative rounded-3xl overflow-hidden bg-cover bg-center min-h-[600px] md:min-h-[800px] flex items-end"
                        style={{ backgroundImage: `url(${slide.image})` }}
                      >
                        {/* Content inside the slide */}
                        <div className=" bg-[#efefef] p-6 m-4 rounded-2xl z-10">
                          <h1 className="text-black text-2xl md:text-4xl font-medium pb-5">
                            {slide.title}
                          </h1>
                          <p className="pb-5 text-sm md:text-base">
                            {slide.description}
                          </p>
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
