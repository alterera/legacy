"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import Image from "next/image";
import { FiCheck } from "react-icons/fi";
import { cn } from "@/lib/utils";
import { useForm } from "react-hook-form";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { IoIosSend } from "react-icons/io";
import { IoMdWarning } from "react-icons/io";
import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button";
import { toast } from "sonner";
import { QuoteFormData } from "@/types/contact";

const services = [
  {
    name: "SaaS Development",
    price: 50000,
    image: "/assets/icons/saas.svg",
    features: [
      "Dynamic Process Automation",
      "Cloud Architecture and Management",
      "Scalable Backend Development",
      "AI-Powered Integrations",
      "Advanced Security Protocols",
      "Cross-Platform Compatibility",
    ],
  },
  {
    name: "DevOps Services",
    price: 8999,
    image: "/assets/icons/devops.svg",
    features: [
      "Cloud Software Setup",
      "Server Optimization & Scaling",
      "CI/CD Pipeline Automation",
      "Server Management",
      "Security & Performance Tuning",
      "Ongoing Maintenence & Support ",
    ],
  },
  {
    name: "Web Development",
    price: 12000,
    image: "/assets/icons/web.jpg",
    features: [
      "CMS Powered Websites",
      "Dynamic Content Management",
      "Scalable Web Solutions",
      "SEO Optimized Websites",
      "Easy Hosting & Deployement",
      "Custom UI/UX Development",
    ],
  },
  {
    name: "App Development",
    price: 40000,
    image: "/assets/icons/app.jpg",
    features: [
      "Cross Platform Development",
      "Scalable Backend Solutions",
      "Custom UI/UX Development",
      "Google & App Store Release",
      "Real Time Data Sync",
      "Secure & Fast Perfomance",
    ],
  },
];

const timelines = [
  {
    label: "2 Weeks",
    category: "Priority Pricing",
    adjustment: 0.8,
    img: "/assets/icons/lightning.png",
  },
  {
    label: "1 Month",
    category: "Priority Pricing",
    adjustment: 0.3,
    img: "/assets/icons/calender.png",
  },
  {
    label: "2 Months",
    category: "Standard Pricing",
    adjustment: 0,
    img: "/assets/icons/tick-2.png",
  },
  {
    label: "3 Months",
    category: "Discounted Pricing",
    adjustment: -0.2,
    img: "/assets/icons/discount.png",
  },
];

const Page = () => {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [basePrice, setBasePrice] = useState(0);
  const [timeline, setTimeline] = useState(2);
  const [budget, setBudget] = useState(100000);
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleServiceSelect = (service: { name: string; price: number }) => {
    setSelectedServices((prev) =>
      prev.includes(service.name)
        ? prev.filter((s) => s !== service.name)
        : [...prev, service.name]
    );
    setBasePrice((prev) =>
      selectedServices.includes(service.name)
        ? prev - service.price
        : prev + service.price
    );
  };

  const handleNext = () => {
    if (step === 1 && selectedServices.length === 0) {
      toast.error("Please select at least one service to continue");
      return;
    }
    setStep((prev) => prev + 1);
  };

  const handlePrev = () => setStep((prev) => prev - 1);

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = async (data: QuoteFormData) => {
    try {
      setIsSubmitting(true);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          selectedServices,
          timeline: timelines[timeline].label,
          estimatedBudget: budget,
          formType: "Quote Form",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send quote request");
      }

      toast.success("Quote request sent successfully!");
      form.reset();
      setSelectedServices([]);
      setBasePrice(0);
      setTimeline(2);
      setBudget(100000);
      setStep(1);
    } catch (error: unknown) {
      console.error("Error sending quote request:", error);
      toast.error("Failed to send quote request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="w-full">
      <div className="px-6 md:px-28 py-10 md:pt-36 md:pb-20 pt-28 text-gray-100 flex flex-col gap-10">
        <div className="flex justify-between pb-10 flex-col md:flex-row">
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-5">
              <div className="w-10 bg-white/40 h-[1px]"></div>
              <p className="">Get Started</p>
            </div>
            <p className="text-white/60 font-medium">
              Estimate time to complete: 2-3 minutes
            </p>
          </div>

          <div className="flex gap-5 pt-8 font-medium text-white/80">
            <p className="">
              Selected Services:{" "}
              <span className="font-medium text-white">{selectedServices.length}</span>
            </p>
            <span className="text-gray-200/30">|</span>
            <p>
              Step <span className="text-white font-medium">{step}</span> of 4
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-10 ">
          <div className="md:w-1/2">
            <h1 className="text-3xl font-medium text-white md:text-6xl lg:text-7xl leading-tight pb-5">
              Let&apos;s Build Your Next{" "}
              <span className="relative">
                Project
                <div className="absolute -bottom-2 left-0 h-1 w-full bg-white/20"></div>
              </span>
            </h1>
            <p className="py-5 text-white/80 font-medium">
              Tell us about your project and we&apos;ll help you bring it to
              life with our expertise in digital solutions.
            </p>
            <InteractiveHoverButton>
              Directly Schedule a Meeting
            </InteractiveHoverButton>
          </div>
          <div className="md:w-1/2 bg-white/10 rounded-2xl p-8">
            <div className="h-full flex flex-col justify-between">
              <h2 className="text-xl font-semibold pb-5">
                Quick Price Estimate
              </h2>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between">
                  <p>Base Price</p>
                  <p>₹{basePrice.toLocaleString()}</p>
                </div>
                <div className="flex justify-between">
                  <p>Timeline Adjustment</p>
                  <p>{(1 + timelines[timeline].adjustment).toFixed(1)}x</p>
                </div>
                <div className="h-[1px] w-full bg-white/20 my-2"></div>
                <div className="flex justify-between font-medium">
                  <p>Estimated Total</p>
                  <p>
                    ₹{" "}
                    {(
                      basePrice +
                      basePrice * timelines[timeline].adjustment
                    ).toLocaleString() + ".00"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-t-[2rem] relative">
        <div className="flex justify-center gap-4 py-2 px-3 rounded-xl absolute top-0 bg-white left-1/2 -translate-x-1/2 -translate-y-1/2 shadow-md">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full ${
                index < step ? "bg-blue-500" : "bg-gray-300"
              }`}
            ></div>
          ))}
        </div>

        <div className="px-6 md:px-28 p-6">
          {step === 1 && (
            <div className="py-10">
              <h2 className="text-3xl py-2 font-semibold text-center">
                Choose Your Services
              </h2>
              <p className="text-center">
                Select the services you need for your project
              </p>
              <div className="grid grid-col-1 md:grid-cols-2 md:grid-rows-2 gap-4 pt-10">
                {services.map((service) => (
                  <Card
                    key={service.name}
                    className={`p-4 cursor-pointer ${
                      selectedServices.includes(service.name)
                        ? "bg-[#192448] text-white"
                        : "bg-gray-50 hover:bg-gray-100"
                    }`}
                    onClick={() => handleServiceSelect(service)}
                  >
                    <CardContent className="relative flex flex-col gap-8">
                      <Image
                        src={"/assets/icons/tick.png"}
                        height={40}
                        width={40}
                        alt="tick"
                        className="absolute top-0 right-0"
                      />
                      {/* Image and Title */}
                      <div className="flex items-center gap-5">
                        <Image
                          src={service.image}
                          height={50}
                          width={60}
                          alt={service.name}
                          className="aspect-square bg-slate-200"
                        />
                        <div className="">
                          <h1 className="text-xl font-medium pb-1">
                            {service.name}
                          </h1>
                          <p className="text-sm">
                            From ₹
                            <span className="font-medium">
                              {service.price.toLocaleString()}
                            </span>
                          </p>
                        </div>
                      </div>

                      {/* Dynamic Features List */}
                      <div className="grid grid-cols-2 gap-3">
                        {service.features.map((feature, index) => (
                          <p
                            key={index}
                            className="flex items-start gap-2 text-sm"
                          >
                            <FiCheck size={18} />
                            {feature}
                          </p>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Show this div only when a service is selected */}
              {selectedServices.length > 0 && (
                <div className="bg-slate-50 p-4 rounded-md mt-4">
                  <h3 className="text-lg font-semibold mb-4">
                    Selected Services:
                  </h3>
                  <div className="flex gap-5 w-fit flex-wrap">
                    {selectedServices.map((service, index) => (
                      <p
                        key={index}
                        className="text-gray-700 text-sm font-medium px-3 py-1 bg-white  rounded-2xl"
                      >
                        {service}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-end">
                <Button onClick={handleNext} className="mt-4">
                  Next
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="py-10">
              <h2 className="text-3xl font-semibold py-2 text-center">
                Choose Your Timeline
              </h2>
              <p className="text-center">
                When would you like your project completed?
              </p>
              <div className="flex justify-between flex-col md:flex-row gap-6 pt-10">
                {timelines.map((time, index) => (
                  <div
                    key={index}
                    onClick={() => setTimeline(index)}
                    className={cn(
                      "relative w-full h-52 transition-colors rounded-2xl flex justify-center items-center flex-col gap-3 cursor-pointer",
                      timeline === index
                        ? "bg-[#192448] text-white" // Custom color when selected
                        : "text-black bg-gray-100 hover:bg-gray-200"
                    )}
                  >
                    <Image
                      src={time.img}
                      height={50}
                      width={50}
                      alt="icon"
                      className="absolute top-6 left-6 p-2 bg-gray-200/20 rounded-lg"
                    />
                    <h2 className="text-xl font-medium">{time.label}</h2>
                    <p className="text-sm">{time.category}</p>
                    <p className="text-xs">
                      Price Adjustment:{" "}
                      <span>{time.adjustment > 0 ? "+" : "-"}</span>{" "}
                      {time.adjustment * 100}%
                    </p>
                  </div>
                ))}
              </div>
              <div className="bg-slate-50 p-4 rounded-md mt-4 flex justify-between">
                <div>
                  <h3 className="text-lg font-semibold mb-2">
                    Timeline Impact on Price
                  </h3>
                  <p className="text-gray-700 text-sm font-medium">
                    Selected:{" "}
                    <span className="font-semibold">
                      {timelines[timeline].label}
                    </span>
                  </p>
                </div>

                <div>
                  <h1 className="font-medium text-2xl">
                    ₹
                    {(
                      basePrice +
                      basePrice * timelines[timeline].adjustment
                    ).toLocaleString()}
                  </h1>
                  <p className="text-xs font-medium text-end">Updated Total</p>
                </div>
              </div>

              <div className="flex justify-between">
                <Button onClick={handlePrev} className="mt-4 mr-2">
                  Back
                </Button>
                <Button onClick={handleNext} className="mt-4">
                  Next
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="py-10">
              <h2 className="text-3xl font-semibold py-2 text-center">
                Investment Range
              </h2>
              <p className="text-center">
                What&apos;s your expected budget for this project?
              </p>

              {/* Budget Slider */}
              <div className="pt-10">
                <div className="flex justify-between max-w-3xl mx-auto">
                  <p>10K</p>
                  <p>5L</p>
                  <p>10L</p>
                </div>
                <Slider
                  min={10000}
                  max={1000000}
                  value={[budget]}
                  step={10000}
                  onValueChange={(val) => setBudget(val[0])}
                  className="max-w-3xl mx-auto pt-3 pb-8"
                />

                {/* Budget Summary */}
                <div className="max-w-3xl mx-auto p-6 bg-gray-100 rounded-xl">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium pb-2">Your Budget</p>
                      <p className="text-sm">
                        {budget < 100000
                          ? "10k+ (Small Project)"
                          : budget >= 100000 && budget < 200000
                          ? "1L+ (Small Project)"
                          : budget >= 200000 && budget < 500000
                          ? "2L+ Medium Project"
                          : budget >= 500000 && budget < 700000
                          ? "5L+ Big Project"
                          : "7L+ Enterprise Level"}
                      </p>
                    </div>
                    <div>
                      <h1 className="text-3xl font-semibold">
                        ₹{budget.toLocaleString()}
                      </h1>
                    </div>
                  </div>

                  {/* Conditional Warning Message */}
                  {budget <
                    basePrice + basePrice * timelines[timeline].adjustment && (
                    <div className="mt-4 p-4 bg-red-100 text-red-700 rounded-md">
                      <div>
                        <h3 className="font-semibold pb-2 flex items-center gap-2">
                          <IoMdWarning size={20} />
                          Budget Consideration
                        </h3>
                        <p className="pl-7 text-sm">
                          Your selected services estimate (₹
                          {(
                            basePrice +
                            basePrice * timelines[timeline].adjustment
                          ).toLocaleString()}
                          ) exceeds your budget. Consider adjusting budget or
                          timeline.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Navigation Buttons */}
              <div className="flex justify-between">
                <Button onClick={handlePrev} className="mt-4 mr-2">
                  Back
                </Button>
                <Button onClick={handleNext} className="mt-4">
                  Next
                </Button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="py-10">
              <h2 className="text-3xl py-2 font-semibold text-center">
                Get Your Quote
              </h2>
              <p className="text-center">
                Fill in your details to receive a detailed quote
              </p>
              <div className="flex py-10 flex-col md:flex-row">
                <div className="flex flex-col md:w-1/2">
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 md:w-[70%]">
                      {/* Name Field */}
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Your Name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {/* Email Field */}
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder="Your Email"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {/* Phone Field */}
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone</FormLabel>
                            <FormControl>
                              <Input
                                type="text"
                                placeholder="Your Phone"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {/* Message Field */}
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Message</FormLabel>
                            <FormControl>
                              <Textarea placeholder="Your Message" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </form>
                  </Form>
                </div>

                <div className="md:w-1/2 bg-gray-100 rounded-xl px-6 py-4 mt-4">
                  <div className="flex flex-col gap-5">
                    <div>
                      <p className="pb-1 text-sm font-medium">Selected Services:</p>
                      <p className="bg-gray-300 rounded-xl px-4 text-sm font-medium w-fit">
                        {selectedServices.join(", ")}
                      </p>
                    </div>
                    <div>
                      <p className="pb-1 text-sm font-medium">Timeline:</p>
                      <p>{timelines[timeline].label}</p>
                    </div>
                    <div>
                      <p className="pb-1 text-sm font-medium">Budget Range:</p>
                      <p>₹{budget.toLocaleString()}</p>
                    </div>
                    <div className="h-[1px] w-full bg-black/20 mt-2"></div>
                    <div className="flex justify-between font-medium">
                      <p className="text-lg">Final Price:</p>
                      <p className="text-xl">
                        ₹
                        {(
                          basePrice *
                          (1 + timelines[timeline].adjustment)
                        ).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <Button onClick={handlePrev}>Back</Button>
                <Button 
                  type="submit" 
                  className="flex items-center"
                  onClick={form.handleSubmit(onSubmit)}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Submit"} <IoIosSend />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Page;
