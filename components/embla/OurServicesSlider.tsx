"use client";

import React from "react";
import { EmblaOptionsType } from "embla-carousel";
import {
  PrevButton,
  NextButton,
  usePrevNextButtons,
} from "./EmblaCarouselArrowButtons";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

type PropType = {
  slides: {
    title: string;
    description: string;
    image: string;
    btnTitle: string;
    btnUrl: string;
  }[];
  options?: EmblaOptionsType;
};

const OurSerivesSlider: React.FC<PropType> = (props) => {
  const { slides, options } = props;
  const [emblaRef, emblaApi] = useEmblaCarousel(options, [Autoplay()]);

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  } = usePrevNextButtons(emblaApi);

  return (
    <section className="embla_2">
      <div className="embla__viewport relative" ref={emblaRef}>
        <div className="flex">
          {slides.map((slide, i) => (
            <div
              className="embla__slide_2 grid grid-cols-1 overflow-hidden sm:min-h-[450px] md:min-h-[600px] lg:grid-cols-2 items-center mx-1 bg-slate-50 rounded-2xl"
              key={i}
            >
              {/* Left: Text Content */}
              <div className="relative p-5 md:px-10 space-y-5">
                <h1 className="text-3xl font-medium md:text-4xl">
                  {slide.title}
                </h1>
                <p className="text-sm md:text-base pb-5">{slide.description}</p>
                <button className="bg-[#192448] text-white px-4 py-2 rounded-full flex gap-1 items-center group hover:bg-[#243364]">{slide.btnTitle}<ArrowUpRight size={18} className="group-hover:rotate-45 transition-all duration-150"/></button>
              </div>

              {/* Right: Image with Fixed Height */}
              <div className="relative aspect-square lg:aspect-auto h-full">
                <Image
                  src={slide.image}
                  width={400}
                  height={300}
                  alt="slide"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
        <div className="absolute bottom-8 right-8 flex gap-4">
          <div className="embla__buttons">
            <PrevButton
              onClick={onPrevButtonClick}
              disabled={prevBtnDisabled}
              className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-400 hover:border-[#192448] transition-all"
            />
            <NextButton
              onClick={onNextButtonClick}
              disabled={nextBtnDisabled}
              className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-400 hover:border-[#192448] transition-all"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurSerivesSlider;
