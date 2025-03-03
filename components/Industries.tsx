import React from "react";
import FlowingMenu from "@/components/ui/flowing-menu";
import GradientText from "./ui/gradient-text";

const demoItems = [
  {
    link: "#",
    text: "Technology & Software",
    image: "https://picsum.photos/600/400?random=1",
  },
  {
    link: "#",
    text: "Transportation",
    image: "https://picsum.photos/600/400?random=4",
  },
  {
    link: "#",
    text: "Healthcare",
    image: "https://picsum.photos/600/400?random=2",
  },
  {
    link: "#",
    text: "Education",
    image: "https://picsum.photos/600/400?random=3",
  },
];

const Industries = () => {
  return (
    <section className="w-full bg-white">
      <div className="px-6 py-10 md:py-14 md:px-16">
        <div className="flex flex-col md:flex-row w-full mb-10 md:mb-24 gap-5">
          <h1 className="text-3xl md:text-4xl md:w-[40%]">
            Why you should partner with Alterera Networks
          </h1>
          <p className="md:w-[60%] text-md md:text-lg font-light">
            Partner with us to benefit from our extensive industry expertise,
            innovative solutions, and customer-focused approach. Together,
            we&apos;ll help your business achieve its goals and flourish in a
            competitive market.
          </p>
        </div>
        <div className="flex gap-5">
          <div className="w-1/2">
            <h1 className="text-2xl md:text-4xl font-bold mb-5">
              Industries we serve
            </h1>
            <div style={{ height: "400px", position: "relative" }}>
              <FlowingMenu items={demoItems} />
            </div>
          </div>

          <div className="w-1/2">
            <div className="relative flex h-full w-full overflow-hidden rounded-2xl border flex-col items-center justify-center">
              <video
                className="absolute top-0 left-0 w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="/assets/videos/about-l.mp4" type="video/mp4" />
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
        </div>
      </div>
    </section>
  );
};

export default Industries;
