import React from "react";
import CountUp from "./ui/count-up";

const Statics = () => {
  return (
    <>
      <section className="bg-[#F4FAFF] px-6 py-10 md:py-5 md:px-16">
        <div className="flex flex-col md:flex-row justify-around items-center text-center md:text-start gap-10">
          {[1,2,3].map((i) => (
              <div key={i}>
              <p>SaaS Development</p>
              <h1 className="font-bold text-9xl">
                <CountUp
                  from={0}
                  to={21}
                  separator=","
                  direction="up"
                  duration={1}
                  className="count-up-text"
                />
                <span className="text-4xl font-bold">+ </span>
                <span className="font-normal text-sm">SaaS Platform</span>
              </h1>
            </div>
          ))}
          
          
        </div>
      </section>
    </>
  );
};

export default Statics;
