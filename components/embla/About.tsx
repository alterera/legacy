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
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// Define the slide type to match your slide data structure
type SlideType = {
  image: string;
  title: string;
  description: string;
  link: string;
};

type PropType = {
  slides: SlideType[];
  options?: EmblaOptionsType;
};

const EmblaCarousel: React.FC<PropType> = (props) => {
  const { slides, options } = props;
  const [emblaRef, emblaApi] = useEmblaCarousel(options, [Autoplay()]);

  // const onNavButtonClick = useCallback((emblaApi: EmblaCarouselType) => {
  //   const autoplay = emblaApi?.plugins()?.autoplay;
  //   if (!autoplay) return;

  //   const resetOrStop =
  //     autoplay.options.stopOnInteraction === false
  //       ? autoplay.reset
  //       : autoplay.stop;

  //   resetOrStop();
  // }, []);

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
      <div className="embla__controls pb-5">
        <div className="embla__buttons flex gap-4">
          <PrevButton
            onClick={onPrevButtonClick}
            disabled={prevBtnDisabled}
            className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-gray-400 hover:border-blue-500 transition-all"
          />

          <NextButton
            onClick={onNextButtonClick}
            disabled={nextBtnDisabled}
            className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-gray-400 hover:border-blue-500 transition-all"
          />
        </div>

        <div className="embla__dots">
          {scrollSnaps.map((_, index) => (
            <DotButton
              key={index}
              onClick={() => onDotButtonClick(index)}
              className={"embla__dot_about".concat(
                index === selectedIndex ? " embla__dot--selected_about " : ""
              )}
            />
          ))}
        </div>
      </div>

      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container">
          {slides.map((slide, index) => (
            <div key={index} className="embla__slide_about">
              <div
                className="relative rounded-3xl overflow-hidden bg-cover bg-center min-h-[500px] md:min-h-[700px] flex items-end"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="bg-[#efefef] p-6 m-4 rounded-2xl z-10">
                  <Link href={slide.link} className="flex items-center justify-between pb-5 group cursor-pointer">
                    <h1 className="text-black text-2xl md:text-4xl font-medium">
                      {slide.title}
                    </h1>
                    <span
                      
                      className="border p-2 md:p-4 rounded-full bg-[#192448]"
                    >
                      <ArrowUpRight size={28} color="white" className="group-hover:rotate-45 transition-all duration-200"/>
                    </span>
                  </Link>
                  <p className="pb-5 text-sm md:text-base">
                    {slide.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EmblaCarousel;
