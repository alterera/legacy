import React from "react";
// import FlowingMenu from "@/components/ui/flowing-menu";
// import GradientText from "./ui/gradient-text";

const Industries = () => {
  return (
    <section className="w-full bg-white px-6 py-10 md:py-14 md:px-28">
      <h1 className="py-5 font-medium text-sm">
          &#x2022; Why Choose Us
      </h1>
      <div className="flex flex-col md:flex-row w-full mb-10 md:mb-24 gap-5">
        <h1 className="text-3xl md:text-4xl md:w-[40%]">
          Why you should partner with Alterera Networks
        </h1>
        <p className="md:w-[60%] text-md md:text-lg font-light md:text-end">
          Partner with us to benefit from our extensive industry expertise,
          innovative solutions, and customer-focused approach. Together,
          we&apos;ll help your business achieve its goals and flourish in a
          competitive market.
        </p>
      </div>
      <div className="flex gap-10">
        <div className="w-full md:w-1/2">
          <h1 className="text-2xl md:text-4xl font-semibold mb-5">
            Industries we serve
          </h1>
          <div className="text-4xl" 
          // style={{ height: "400px", position: "relative" }}
          >
            <h1 className="text-3xl py-5 md:py-8 hover:-translate-x-2 transition-all duration-200 cursor-pointer">Technology</h1>
            <hr />
            <h1 className="text-3xl py-5 md:py-8 hover:-translate-x-2 transition-all duration-200 cursor-pointer">Education</h1>
            <hr />
            <h1 className="text-3xl py-5 md:py-8 hover:-translate-x-2 transition-all duration-200 cursor-pointer">Transportation</h1>
            <hr />
            <h1 className="text-3xl py-5 md:py-8 hover:-translate-x-2 transition-all duration-200 cursor-pointer">Healthcare</h1>
            <hr />
            <h1 className="text-3xl pt-5 md:pt-8 hover:-translate-x-2 transition-all duration-200 cursor-pointer">Finance</h1>
          </div>
        </div>

        <div className="hidden md:flex md:w-1/2">
          <div className="relative flex h-full w-full overflow-hidden rounded-2xl border flex-col items-center justify-center">
            <video
              className="absolute top-0 left-0 w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="/assets/videos/industry.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Industries;
