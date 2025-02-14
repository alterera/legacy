import React from "react";
import RotatingText from "@/ui/RotatingText";
import Spline from "@splinetool/react-spline/next";
import LogoSlider from "@/ui/LogoWall";

interface LogoItem {
  imgUrl: string;
  altText: string;
}

const logoImgs: LogoItem[] = [
  { imgUrl: "/assets/brands/brand-1.svg", altText: "Brand 1" },
  { imgUrl: "/assets/brands/brand-2.avif", altText: "Brand 2" },
  { imgUrl: "/assets/brands/brand-3.avif", altText: "Brand 3" },
  { imgUrl: "/assets/brands/brand-4.avif", altText: "Brand 4" },
];

const Hero = () => {
  return (
    <>
      <section className="relative max-w-7xl mx-auto">
        {/* spline object background */}
        <div className="absolute -top-36 md:top-0 inset-0 -z-10 h-[95vh]">
          <Spline
            scene="https://prod.spline.design/36Ou-AE4gY8TlnBG/scene.splinecode"
            className="max-w-[1200px] md:max-w-[90%] md:max-h-[70vh]"
          />
        </div>

        {/* Hero Text Content */}
        <div className="container mx-auto flex flex-col justify-center gap-10 px-4 md:gap-5 md:items-center h-[69vh]">
          <h1 className="text-6xl md:text-8xl leading-[4rem] md:text-center">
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

          <p className="text-xl font-normal md:max-w-lg md:text-center">
            Unlock Growth Potential, Skyrocket Profits with Cutting-Edge
            Technology Solutions Tailored to Your Business.
          </p>
        </div>
        <div
          style={{ height: "max-content", width: "100%", position: "relative" }}
        >
          <LogoSlider
            items={logoImgs} // ✅ Type now correctly recognized
            direction="horizontal"
            pauseOnHover={true}
            size="clamp(8rem, 1rem + 20vmin, 25rem)"
            duration="30s"
            bgColor="#FFFFFF00"
            bgAccentColor="#FFFFFF00"
          />
        </div>
      </section>
    </>
  );
};

export default Hero;
