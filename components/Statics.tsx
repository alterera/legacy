import React from "react";
import { NumberTicker } from "./magicui/number-ticker";

interface statData {
  title: string;
  count: number;
  suffix: string;
  subtitle: string;
}

interface SecProps {
  title: string;
  count: number;
  suffix: string;
  subtitle: string;
}

const statData: statData[] = [
  {
    title: "Custom SaaS Development",
    count: 12,
    suffix: "+",
    subtitle: "SaaS Platforms",
  },
  {
    title: "Enterprise Software Solutions",
    count: 8,
    suffix: "+",
    subtitle: "Softwares Delivered",
  },
  {
    title: "Full Stack Web Solutions",
    count: 32,
    suffix: "+",
    subtitle: "Built for speed",
  },
];

const Statics = () => {
  return (
    <>
      <section id="stats" className="bg-white px-6 py-5 sm:px-10 md:py-16 w-full md:px-28">
        <div className="mx-auto grid max-w-7xl gap-12 sm:grid-cols-3 sm:gap-10 sm:divide-x md:divide-gray-300">
          {statData.map((stat, i) => (
            <Sec
              title={stat.title}
              count={stat.count}
              suffix={stat.suffix}
              subtitle={stat.subtitle}
              key={i}
            />
          ))}
        </div>
      </section>
    </>
  );
};

const Sec: React.FC<SecProps> = ({ title, count, suffix, subtitle }) => {
  return (
    <>
      <div className="flex-1 px-8 max-sm:text-center w-full">
        <h2 className="mb-2 text-sm font-medium text-gray-500">{title}</h2>
        <div className="flex items-baseline justify-center font-semibold sm:justify-start">
          <NumberTicker
            className="text-5xl text-black sm:text-4xl md:text-8xl lg:text-9xl"
            aria-label="30 30"
            value={count}
          />
          <span className="text-2xl text-black md:text-4xl lg:text-6xl">
            {suffix}
          </span>
          <span className="mt-2 text-sm font-medium text-gray-500">
            {subtitle}
          </span>
        </div>
      </div>
    </>
  );
};

export default Statics;
