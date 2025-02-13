"use client";

import { Box, Lock, Search, Settings, Sparkles } from "lucide-react";
import { GlowingEffect } from "@/ui/GlowingEffect";

export default function Process() {
  return (
    <div className="px-5 md:px-36">
      <div className="mx-auto bg-white bg-opacity-95 pt-5 pb-8 flex flex-col gap-5">
        <h1 className="text-3xl md:text-4xl text-center">
          Our{" "}
          <span className="bg-[#163435] px-2 font-bold text-white">
            Process
          </span>
        </h1>

        <p className="text-center md:text-xl">
            The process we follow to turn ideas into code.
          </p>
      </div>

      {/* <div className="px-6"> */}
        <ul className="grid grid-cols-1 grid-rows-none gap-4 md:grid-cols-12 md:grid-rows-3 lg:gap-4 xl:max-h-[34rem] xl:grid-rows-2">
          <GridItem
            area="md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/5]"
            icon={<Box className="h-4 w-4 text-black " />}
            title="Deep Research"
            description="A depth market study is our heart of production. We focus on the solution to people's problems."
          />

          <GridItem
            area="md:[grid-area:1/7/2/13] xl:[grid-area:2/1/3/5]"
            icon={
              <Settings className="h-4 w-4 text-black " />
            }
            title="Tech Stack"
            description="Most advanced technologies are used in our products and has always been updated with the latest trends."
          />

          <GridItem
            area="md:[grid-area:2/1/3/7] xl:[grid-area:1/5/3/8]"
            icon={<Lock className="h-4 w-4 text-black " />}
            title="Development"
            description="Start developing the product from idea to reality with our expert team using the latest tech stack."
          />

          <GridItem
            area="md:[grid-area:2/7/3/13] xl:[grid-area:1/8/2/13]"
            icon={
              <Sparkles className="h-4 w-4 text-black " />
            }
            title="Testing"
            description="Every release of our products is adequately examined with multiple levels concerning bugs and user experience."
          />

          <GridItem
            area="md:[grid-area:3/1/4/13] xl:[grid-area:2/8/3/13]"
            icon={
              <Search className="h-4 w-4 text-black " />
            }
            title="Customer Support"
            description="Customers can ask us questions anytime, and we are committed to answering them on time."
          />
        </ul>
      </div>
    // </div>
  );
}

interface GridItemProps {
  area: string;
  icon: React.ReactNode;
  title: string;
  description: React.ReactNode;
}

const GridItem = ({ area, icon, title, description }: GridItemProps) => {
  return (
    <li className={`min-h-[14rem] list-none ${area}`}>
      <div className="relative h-full rounded-2.5xl border  p-2  md:rounded-3xl md:p-3">
        <GlowingEffect
          spread={40}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
        />
        <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-0.75 p-6  md:p-6">
          <div className="relative flex flex-1 flex-col justify-between gap-3">
            <div className="w-fit rounded-lg border border-gray-600 p-2 ">
              {icon}
            </div>
            <div className="space-y-3">
              <h3 className="pt-0.5 text-xl/[1.375rem] font-semibold -tracking-4 md:text-2xl/[1.875rem] text-balance text-black ">
                {title}
              </h3>
              <h2
                className="[&_b]:md:font-semibold [&_strong]:md:font-semibold text-sm/[1.125rem] 
              md:text-base/[1.375rem]  text-black "
              >
                {description}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
};
