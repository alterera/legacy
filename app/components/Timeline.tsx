"use client";

import React from "react";

interface TimelineCheckpoint {
  year: string;
  title: string;
  description: string;
}

const timelineData: TimelineCheckpoint[] = [
  {
    year: "2020",
    title: "Our Beginning",
    description: "Founded with a vision to transform digital solutions in North East India.",
  },
  {
    year: "2021",
    title: "Growth & Expansion",
    description: "Expanded our services and team to serve more clients across the region.",
  },
  {
    year: "2022",
    title: "Innovation Hub",
    description: "Launched our innovation hub to develop cutting-edge solutions.",
  },
  {
    year: "2023",
    title: "Market Leadership",
    description: "Established ourselves as the leading software enterprise in North East India.",
  },
];

const Timeline: React.FC = () => {
  return (
    <div className="relative mx-auto max-w-6xl px-4 py-16">
      {/* Vertical Line */}
      <div className="absolute left-0 md:left-1/2 h-full w-0.5 md:-translate-x-1/2 bg-gradient-to-b from-primary via-primary/50 to-primary/20" />

      {/* Timeline Items */}
      <div className="space-y-16">
        {timelineData.map((checkpoint, index) => (
          <div key={index} className="relative">
            {/* Checkpoint Circle */}
            <div className="absolute -left-3 md:left-1/2 -translate-x-1/2">
              <div className="flex h-8 w-8 md:h-12 md:w-12 items-center justify-center rounded-full border-4 border-white bg-primary shadow-lg">
                <div className="h-3 w-3 rounded-full bg-white" />
              </div>
            </div>

            {/* Content */}
            <div
              className={`w-full md:w-[45%] pl-12 md:pl-0 ${
                index % 2 === 0 
                  ? "md:mr-auto md:ml-0" 
                  : "md:ml-auto md:mr-0"
              }`}
            >
              <div className="rounded-lg bg-white p-6 shadow-lg">
                <div className="mb-2 text-sm font-medium text-primary">
                  {checkpoint.year}
                </div>
                <h3 className="mb-2 text-xl font-semibold">{checkpoint.title}</h3>
                <p className="text-gray-600">{checkpoint.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline; 