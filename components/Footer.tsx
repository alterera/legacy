"use client";

import { Phone, Mail } from "lucide-react";
import Link from "next/link";
import { MdArrowOutward } from "react-icons/md";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { ContactFormData } from "@/types/contact";

const socialLinks = [
  {
    name: "Instagram",
    url: "https://instagram.com/alterera_net",
  },
  {
    name: "Facebook",
    url: "https://facebook.com/alterera.net",
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/company/Alterera",
  },
  {
    name: "Github",
    url: "https://github.com/alterera",
  },
  {
    name: "WhatsApp",
    url: "https://wa.me/+919906514212",
  },
];

const Footer = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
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
          formType: "Footer Contact Form",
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
    <footer className="text-white px-6 md:px-28 py-5">
      <div className="grid md:grid-cols-2 gap-10 md:py-14 py-5">
        {/* Left Section */}
        <div>
          <h2 className="text-3xl md:text-5xl font-medium mb-14">
            Let&apos;s Start a Meaningful Conversation and Create Something
            Great Together.
          </h2>
          {/* Social Media Links */}
          <div className="mb-14">
            <h3 className="font-semibold mb-2">Social Media</h3>
            <div className="flex flex-wrap gap-4 text-sm md:text-base md:w-[50%]">
              {socialLinks.map((social, i) => (
                <Link
                  href={social.url}
                  className="hover:underline flex items-center gap-2"
                  key={i}
                >
                  {social.name} <MdArrowOutward />
                </Link>
              ))}
            </div>
          </div>

          {/* Address */}
          <div>
            <h3 className="font-semibold mb-2">Address</h3>
            <div className="text-sm md:text-base flex flex-col gap-2">
              <p>1st Floor, Kalpana Market, GNB Rd</p>
              <p>Guwahati, Assam - 781003 <span className="italic">IN</span></p>
              {/* <p>CIN: U62012AS2024PTC026178</p> */}
            </div>
            <div className="text-sm md:text-base flex flex-col gap-2">
              <Link
                href="tel:+919906514212"
                className="mt-5 flex gap-1 items-center"
              >
                <Phone size={16} />
                +91 990 651 4212
              </Link>
              <p>
                <a
                  href="mailto:hello@alterera.net"
                  className="hover:underline flex items-center gap-2"
                >
                  <Mail size={16} /> hello@alterera.net
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Right Section - Contact Form */}
        <div className="flex flex-col h-full">
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4 flex-grow">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-[#20305B] text-white px-4 py-3 rounded-md focus:ring-blue-400"
              {...form.register("name", { required: true })}
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full bg-[#20305B] text-white px-4 py-3 rounded-md focus:ring-blue-400"
              {...form.register("email", { required: true })}
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              className="w-full bg-[#20305B] text-white px-4 py-3 rounded-md flex-grow"
              {...form.register("message", { required: true })}
            ></textarea>
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-10">
              <button
                type="submit"
                disabled={isSubmitting}
                className="hover:outline bg-[#415eaf] outline-[#63739d] duration-300 transition px-5 py-2 rounded-full text-white font-medium w-fit text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
              <p className="text-sm font-medium">Let&apos;s Connect and discuss your dream to make it a reality.</p>
            </div>
          </form>
        </div>
      </div>

      {/* Bottom Section */}
      <hr className="my-5 border-gray-700" />
      <div className="container mx-auto flex flex-col md:flex-row justify-between text-center text-sm text-gray-400 gap-2">
        <p>© {new Date().getFullYear()} - Alterera Networks Pvt. Ltd.</p>
        <div className="flex gap-6 justify-center text-xs">
          <Link href="/privacy-policy" className="hover:underline">
            Privacy Policy
          </Link>
          <Link href="/terms-of-use" className="hover:underline">
            Terms of Use
          </Link>
          <Link href="/refund-policy" className="hover:underline">
            Refund Policy
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
