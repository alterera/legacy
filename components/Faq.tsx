"use client";
import React from "react";
import { Accordion, AccordionItem } from "@heroui/accordion";

type Faq = {
  title: string;
  answer: string;
};

const Faq = () => {
  const contents: Faq[] = [
    {
      title: "How can we contact Alterera?",
      answer:
        "You can contact us via email, phone, WhatsApp or through the website's onboarding form. We are available to answer any inquiries and assist your needs promptly.",
    },
    {
      title: "What services do you offer?",
      answer:
        "We offer software development, AI solutions, and digital marketing services tailored to your business needs.",
    },
    {
      title: "Do you provide website maintenance services?",
      answer:
        "Yes, we offer regular updates, security enhancements, performance monitoring, and ongoing support to ensure your website stays optimized, secure, and user-friendly at all times.",
    },
  ];

  return (
    <>
      <section className="container max-w-7xl mx-auto px-6 md:px-4 py-10">
        <div className="flex items-center flex-col w-full">
          <h1 className="inline px-2 text-3xl md:text-4xl bg-[#163435] font-bold text-white">
            FAQs
          </h1>
          <p className="text-base font-light p-4 text-center">
            Frequently asked questions are answered here
          </p>
          <Accordion variant="bordered">
            {contents.map((item, i) => (
              <AccordionItem
                key={i}
                aria-label={`Accordion ${i}`}
                title={item.title}
              >
                {item.answer}
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
};

export default Faq;
