"use client";

import React from "react";
import Image from "next/image";
import Timeline from "../../components/Timeline";

// const contactTabs = [
//   {
//     title: "General Inquiry",
//     description: "For general questions and information",
//     email: "hello@alterera.net",
//     time: "Response within 24 hours",
//     url: "mailto:hello@alterera.net",
//   },
//   {
//     title: "Career Opportunities",
//     description: "Send us your resume for the openings",
//     email: "careers@alterera.net",
//     time: "Response within 72 hours",
//     url: "mailto:careers@alterera.net",
//   },
//   {
//     title: "Technical Support",
//     description: "For existing clients needing assistance",
//     email: "support@alterera.net",
//     time: "Response within 12 hours",
//     url: "mailto:support@alterera.net",
//   },
// ];

const Page = () => {
  return (
    <section className="w-full">
      <div className="md:px-28 px-6 pt-24 pb-10 text-white">
        <div className="flex flex-col py-10 justify-between gap-10 md:gap-48">
          <p className="font-medium text-white/80">About Us</p>
          <div className="flex flex-col md:flex-row gap-16 md:gap-48">
            <div className="md:w-2/3">
              <h1 className="text-5xl md:text-7xl font-normal mb-4">
                We Turn Caffiene <br /> into Codes!
              </h1>
              <p className="w-full md:w-[90%] mt-2 text-base md:text-lg text-white/80 lg:text-xl">
                A team of passionate developers and dedicated professionals
                committed to helping you deliver exceptional value to your
                customers.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-lg font-medium text-white/60 mb-2">
                Our Vision
              </p>
              <p className="flex items-center gap-1">
                Delivering Value, Building Trust, and Empowering Customers
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-t-[2rem] bg-white md:px-16 px-6 pt-10 md:pt-20 pb-16">
        <div className="flex flex-col gap-10 md:gap-16">
          <div className="flex flex-col md:flex-row gap-5 md:gap-10">
            <div className="flex-1 space-y-2 md:space-y-6 ">
              <h1 className="text-3xl font-medium lg:text-4xl">Who are we?</h1>
              <p className="text-gray-600">
                A software development company established in 2024. We
                specialise in crafting custom websites, web applications, and
                SaaS solutions for businesses of all sizes. Our mission is to
                deliver value, build trust, and empower our clients through
                innovative, user-friendly software that drives success.
              </p>
              <p className="text-gray-600">
                At Alterera, we understand that every business is unique.
                That&apos;s why we take the time to deeply understand your goals
                and requirements before starting any project. Our dedicated team
                collaborates closely with you to create tailored solutions that
                not only meet your needs but also exceed your expectations.
                Let&apos;s work together to bring your vision to life.
              </p>
            </div>
            <Image
              src={"/assets/about/we.webp"}
              height={1200}
              width={630}
              alt="ss"
              className="flex-1 rounded-[1rem]"
            />
          </div>
          <div className="flex flex-col md:flex-row-reverse gap-5 md:gap-10">
            <div className="flex-1 space-y-2 md:space-y-6 ">
              <h1 className="text-3xl font-medium lg:text-4xl">
                To Build or Not to Build
              </h1>
              <p className="text-gray-600">
                At Alterera, we started with a simple belief: technology should
                make life better, not more complicated. Since 2020, we&apos;ve
                been helping businesses turn their ideas into tools that solve
                real problems and create real value.
              </p>
              <p className="text-gray-600">
                We&apos;re not just here to write code. We&apos;re here to
                listen, to understand your goals, and to build something that
                truly works for you. Whether it&apos;s a custom website, a web
                application, or a platform that transforms how you do business,
                we approach every project with the same question: “How can we
                make this meaningful?”
              </p>
              <p className="text-gray-600">
                What drives us is knowing that the work we do has a direct
                impact on our clients and their customers. Every project is a
                partnership, every solution is tailored, and every idea is
                treated with care. At the end of the day, it&apos;s not just
                about technology—it&apos;s about creating something that
                matters. That&apos;s why we do what we do.
              </p>
            </div>
            <Image
              src={"/assets/about/data-centre-girl.webp"}
              height={1200}
              width={630}
              alt="ss"
              className="flex-1 rounded-[1rem]"
            />
          </div>
        </div>

        <div>
            <Timeline />
        </div>
      </div>
    </section>
  );
};

export default Page;
