import React from "react";
import CountUp from "./ui/count-up";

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
    title: "SaaS Development",
    count: 4,
    suffix: "+",
    subtitle: "SaaS Products",
  },
  {
    title: "Software Solutions",
    count: 21,
    suffix: "+",
    subtitle: "Softwares",
  },
  {
    title: "Serving Customers",
    count: 43,
    suffix: "+",
    subtitle: "Clients Served",
  },
];

const Statics = () => {
  return (
    <>
      <section className="bg-white px-6 py-10 md:py-15 md:px-16 text-[#27293B]">
        <div className="flex flex-col md:flex-row justify-around items-center text-center md:text-start gap-16 md:gap-10">
          {statData.map((data, i) => (
            <Sec
              title={data.title}
              count={data.count}
              suffix={data.suffix}
              subtitle={data.subtitle}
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
      <div>
        <p className="font-semibold pb-3">{title}</p>
        <div className="flex items-baseline">
          <h1 className="font-medium text-5xl md:text-9xl">
            <CountUp
              from={0}
              to={count}
              separator=","
              direction="up"
              duration={1}
              className="count-up-text"
            />
          </h1>
          <span className="text-3xl md:text-5xl font-medium">{suffix} </span>
          <span className="font-normal text-md">{subtitle}</span>
        </div>
      </div>
    </>
  );
};

export default Statics;
