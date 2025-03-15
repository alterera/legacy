import React from "react";
import { EmblaOptionsType } from "embla-carousel";
import { DotButton, useDotButton } from "./EmblaCarouselDotButton";
import {
  PrevButton,
  NextButton,
  usePrevNextButtons,
} from "./EmblaCarouselArrowButtons";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";

type SlideType = {
  title: string;
  description: string;
  icon: string;
  bgColor: string;
};

type PropType = {
  slides: SlideType[];
  options?: EmblaOptionsType;
};

const WhyUs: React.FC<PropType> = ({ slides, options }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel(options, [Autoplay()]);
  const { selectedIndex, scrollSnaps, onDotButtonClick } =
    useDotButton(emblaApi);

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  } = usePrevNextButtons(emblaApi);

  return (
    <section className="embla">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="flex gap-1 md:m-4">
          {slides.map((slide, i) => {
            return (
              <div
                className="embla__slide py-10 mx-1 border rounded-lg hover:shadow-md flex flex-col justify-between h-52"
                key={i}
              >
                {/* Dynamic Lucide Icon with Background Color */}
                <div
                  className="rounded-md p-2 w-fit"
                  style={{ backgroundColor: slide.bgColor }}
                >
                  <Image
                    src={"/assets/icons/star.svg"}
                    height={35}
                    width={35}
                    alt="dsd"
                  />
                </div>

                <h1 className="font-semibold text-gray-700 text-xl">
                  {slide.title}
                </h1>
                <p className="text-sm">{slide.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="embla__controls md:ml-1 pt-4 md:pt-0">
        <div className="embla__buttons">
          <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
          <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
        </div>

        <div className="embla__dots">
          {scrollSnaps.map((_, index) => (
            <DotButton
              key={index}
              onClick={() => onDotButtonClick(index)}
              className={"embla__dot".concat(
                index === selectedIndex ? " embla__dot--selected" : ""
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
