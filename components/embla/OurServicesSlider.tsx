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
import { Button } from "../ui/button";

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
              className="embla__slide_2 flex flex-col md:flex-row items-center mx-1 bg-slate-50 rounded-2xl h-fit"
              key={i}
            >
              {/* Left: Text Content */}
              <div className="md:w-1/2 p-10">
                <h1 className="font-medium text-gray-700 text-2xl md:text-3xl pb-5">
                  {slide.title}
                </h1>
                <p className="text-sm pb-5">{slide.description}</p>
                <Button>{slide.btnTitle}</Button>
              </div>

              {/* Right: Image with Fixed Height */}
              <div className="md:w-1/2 h-[300px] md:h-[500px]">
                <Image
                  src={slide.image}
                  width={400}
                  height={300} 
                  alt="slide"
                  className="w-full h-full object-cover rounded-b-2xl md:rounded-r-2xl md:rounded-bl-none"
                />
              </div>
            </div>
          ))}
        </div>
        <div className="embla__controls md:ml-1 pt-4 md:pt-0 absolute bottom-3 right-0">
          <div className="embla__buttons">
            <PrevButton
              onClick={onPrevButtonClick}
              disabled={prevBtnDisabled}
            />
            <NextButton
              onClick={onNextButtonClick}
              disabled={nextBtnDisabled}
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default OurSerivesSlider;
