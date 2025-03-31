"use client";

import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, MoveRight, Phone } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { ContactFormData } from "@/types/contact";

const contactTabs = [
  {
    title: "General Inquiry",
    description: "For general questions and information",
    email: "hello@alterera.net",
    time: "Response within 24 hours",
    url: "mailto:hello@alterera.net",
  },
  {
    title: "Career Opportunities",
    description: "Send us your resume for the openings",
    email: "careers@alterera.net",
    time: "Response within 72 hours",
    url: "mailto:careers@alterera.net",
  },
  {
    title: "Technical Support",
    description: "For existing clients needing assistance",
    email: "support@alterera.net",
    time: "Response within 12 hours",
    url: "mailto:support@alterera.net",
  },
];

const Page = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      setIsSubmitting(true);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          formType: "Contact Form",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      toast.success("Message sent successfully!");
      form.reset();
    } catch (error: unknown) {
      console.error("Error sending message:", error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="w-full">
      <div className="md:px-28 px-6 pt-24 pb-10 text-white">
        <div className="flex flex-col py-10 justify-between gap-10 md:gap-48">
          <p className="font-medium text-white/80">Contact Us</p>
          <div className="flex flex-col md:flex-row gap-16 md:gap-48">
            <div className="md:w-2/3">
              <h1 className="text-5xl md:text-7xl font-normal mb-4">
                Let&apos;s Start a <br />
                Conversation
              </h1>
              <p className="md:w-[60%] mt-2 text-base md:text-lg text-white/80 lg:text-xl">
                Have a project in mind? We&apos;d love to hear about it.
                Let&apos;s discuss how we can help bring your ideas to life.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-lg font-medium text-white/60 mb-2">Quick Contact</p>
              <p className="flex items-center gap-1"><Phone size={16} />+91 990-651-4212</p>
              <p className="flex items-center gap-2"><Mail size={16} />hello@alterera.net</p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-t-[2rem] bg-white md:px-16 px-6 pt-10 md:pt-20 pb-16">
        <div className="flex flex-col md:flex-row justify-between gap-5">
          {contactTabs.map((contact, i) => (
            <div
              className="group rounded-2xl bg-gray-50 p-8 w-full transition-all duration-300 hover:bg-[#192448] hover:shadow-xl"
              key={i}
            >
              <h3 className="text-xl font-medium group-hover:text-white">{contact.title}</h3>
              <p className="mt-2 text-gray-600 group-hover:text-white/80">
                {contact.description}
              </p>
              <Link
                href={contact.url}
                className="mt-4 inline-flex items-center gap-2 text-primary group-hover:text-white"
              >
                {contact.email} <MoveRight size={16} />
              </Link>
              <p className="mt-2 text-sm text-gray-500 group-hover:text-white/60">{contact.time}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col md:flex-row gap-10">
          <div className="bg-gray-100 w-full md:w-3/4 p-6 rounded-2xl shadow-lg">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div>
                <h1 className="text-3xl font-semibold mb-2">
                  Send us a Message
                </h1>
                <p className="text-sm">
                  Fill out the form below and we&apos;ll get back to you as soon as
                  possible.
                </p>
              </div>
              <InteractiveHoverButton className="w-fit">
                Directly Schedule a Meeting
              </InteractiveHoverButton>
            </div>

            <div className="pt-10">
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <div className="flex flex-col md:flex-row justify-between gap-5 md:gap-10">
                  <div className="md:w-1/2">
                    <Label>Name</Label>
                    <Input
                      className="bg-white py-5"
                      placeholder="Your name"
                      {...form.register("name", { required: true })}
                    />
                  </div>
                  <div className="md:w-1/2">
                    <Label>Email</Label>
                    <Input
                      className="bg-white py-5"
                      placeholder="Your email"
                      type="email"
                      {...form.register("email", { required: true })}
                    />
                  </div>
                </div>
                <div className="w-full pt-5">
                  <Label>Subject</Label>
                  <Input
                    className="bg-white py-5"
                    placeholder="Subject"
                    {...form.register("subject")}
                  />
                </div>
                <div className="w-full pt-5">
                  <Label>Message</Label>
                  <Textarea
                    className="bg-white pb-10"
                    placeholder="Type your message here..."
                    {...form.register("message", { required: true })}
                  />
                  <p className="text-sm text-muted-foreground pt-2">
                    Your message will be copied to the team.
                  </p>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-5 bg-[#192448] py-3 text-white rounded-xl hover:bg-[#233161] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>

          <div className="md:w-1/4 flex flex-col gap-5">
            {/* Visit Our Office Section */}
            <div className="bg-gray-100 p-8 rounded-xl h-[250px] flex flex-col justify-between">
              <div>
                <h1 className="text-xl font-semibold mb-2">Visit Our Office</h1>
                <p>2nd Floor, Kalpana Market, GNB Rd</p>
                <p>Guwahati, Assam - 781003 IN</p>
              </div>
              <div>
                <h1 className="text-lg font-medium">Contact Information</h1>
                <p className="flex items-center gap-1"><Phone size={16} />+91 990-651-4212</p>
                <p className="flex items-center gap-2"><Mail size={16} /> hello@alterera.net</p>
              </div>
            </div>

            {/* Embedded Map Section */}
            <div className="rounded-xl h-[280px] overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3580.359727713303!2d91.7590766!3d26.1849739!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x375a598f686e15b1%3A0xcc0da3e76387cb7f!2sAlterera%20Networks!5e0!3m2!1sen!2sin!4v1741788434260!5m2!1sen!2sin"
                className="w-full h-full rounded-xl"
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Page;
