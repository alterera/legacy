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

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  } = usePrevNextButtons(emblaApi);

  return (
    <section className="embla">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="flex gap-4 md:m-4">
          {slides.map((slide, i) => (
            <div
              className="embla__slide py-10 px-8 mx-2 flex flex-col justify-between h-auto relative"
              key={i}
            >
              <div className="flex items-center gap-4 justify-between">
                <div className="py-4">
                  <h2 className="text-3xl md:text-4xl font-semibold">{slide.name}</h2>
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
