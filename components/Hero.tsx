
import React from "react";
import RotatingText from "@/ui/RotatingText";
import Brands from "./Brands";
import Spline from "@splinetool/react-spline/next";

const Hero = () => {
  
  return (
    <>
      <section className="mx-auto flex max-w-6xl gap-2 flex-col px-4 pb-12 md:gap-20">
        <div className="absolute top-0 flex justify-center inset-0 -z-10 h-[80vh] w-full">
          <Spline
            scene="https://prod.spline.design/36Ou-AE4gY8TlnBG/scene.splinecode"
            className="max-w-[1200px] md:max-w-[90%] md:max-h-[70vh]"
          />

<div id="logo" className="hidden">
</div>
        </div>

        <div className="flex flex-col pt-12 md:items-center gap-8 md:gap-16 md:pt-36 md:text-center">
          <h1 className="text-6xl leading-[4rem]">
            Grow Your{" "}
            <span className="bg-[#163435] px-2 font-bold text-white">
              Business <br />
            </span>
            <span className="font-bold">Digitally </span>& Increase{" "}
            {/* Fixed-width container for rotating text */}
            <span className="inline-block w-[4ch] text-center">
              <RotatingText
                texts={["Profits.", "Margins.", "Results.", "Leads.", "Sales."]}
                mainClassName="inline-flex overflow-hidden"
                staggerFrom={"last"}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-120%" }}
                staggerDuration={0.025}
                splitLevelClassName="overflow-hidden"
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                rotationInterval={2500}
              />
            </span>
          </h1>

          <p className="w-[85%] md:w-[52%] text-base md:text-xl">
            Unlock Growth Potential, Skyrocket Profits with Cutting-Edge
            Technology Solutions Tailored to Your Business.
          </p>
          {/* <Spline scene="https://prod.spline.design/ZEZPUKwfLdGk4xGu/scene.splinecode" /> */}
        </div>
        <Brands />
      </section>
    </>
  );
};

export default Hero;
