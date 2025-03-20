import React, { useState, useEffect, useCallback } from "react";
import { EmblaOptionsType } from "embla-carousel";
import {
  PrevButton,
  NextButton,
  usePrevNextButtons,
} from "./EmblaCarouselArrowButtons";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";

type SlideType = {
  name: string;
  position: string;
  image: string;
  review: string;
};

type PropType = {
  slides: SlideType[];
  options?: EmblaOptionsType;
};

const Review: React.FC<PropType> = ({ slides, options }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel(options, [Autoplay()]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  } = usePrevNextButtons(emblaApi);

  // Update slide index on selection
  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCurrentIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    emblaApi.on("select", onSelect);
    onSelect(); // Set initial index
  }, [emblaApi, onSelect]);

  return (
    <section className="embla relative">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="flex gap-4 md:m-4">
          {slides.map((slide, i) => (
            <div
              className="embla__slide py-10 px-8 mx-2 flex flex-col justify-between h-auto"
              key={i}
            >
              <Image
                src={"/assets/icons/quote.png"}
                height={60}
                width={60}
                alt="quote-ic"
                className="absolute top-32 md:top-40 left-2 opacity-10 h-[40px] w-[40px] md:h-16 md:w-16"
              />
              <div className="flex items-center gap-4 justify-between">
                <div className="py-4">
                  <h2 className="text-3xl md:text-4xl font-medium pb-2">{slide.name}</h2>
                  <p className="text-sm text-gray-500">{slide.position}</p>
                </div>
                <Image
                  src={slide.image}
                  height={140}
                  width={300}
                  alt={slide.name}
                  className="rounded-full h-[100px] w-[100px] md:h-[150px] md:w-[150px]"
                />
              </div>

              <p className="my-8 text-sm md:text-base text-gray-700 leading-relaxed">
                {slide.review}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Slide Index */}
      <div className="absolute bottom-5 right-8 md:right-10 text-slate-600 font-medium text-sm">
        {currentIndex + 1} of {slides.length}
      </div>

      <div className="embla__controls md:ml-1 pt-4 md:pt-0 absolute bottom-2 left-2">
        <div className="embla__buttons">
          <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
          <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
        </div>
      </div>
    </section>
  );
};

export default Review;
