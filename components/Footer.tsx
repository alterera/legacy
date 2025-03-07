import Link from "next/link";
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineEmail, MdArrowOutward } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="bg-[#0E1A3A] text-white px-6 md:px-28 py-5">
      <div className="grid md:grid-cols-2 gap-10 md:py-14 py-5">
        {/* Left Section */}
        <div>
          <h2 className="text-4xl md:text-5xl font-medium mb-14">
            Let&apos;s Start a Meaningful Conversation and Create Something
            Great Together.
          </h2>
          {/* Social Media Links */}
          <div className="mb-14">
            <h3 className="font-semibold mb-2">Social Media</h3>
            <div className="flex flex-wrap gap-4">
              <Link
                href="#"
                className="hover:underline flex items-center gap-2"
              >
                Instagram <MdArrowOutward />
              </Link>
              <Link
                href="#"
                className="hover:underline flex items-center gap-2"
              >
                Facebook <MdArrowOutward />
              </Link>
              <Link
                href="#"
                className="hover:underline flex items-center gap-2"
              >
                LinkedIn <MdArrowOutward />
              </Link>
            </div>
            <div className="flex flex-wrap gap-4 mt-5">
              <Link
                href="#"
                className="hover:underline flex items-center gap-2"
              >
                Github <MdArrowOutward />
              </Link>
              <Link
                href="#"
                className="hover:underline flex items-center gap-2"
              >
                WhatsApp <MdArrowOutward />
              </Link>
            </div>
          </div>

          {/* Address */}
          <div>
            <h3 className="font-semibold mb-2">Address</h3>
            <p>2nd Floor, Kalpana Market, GNB Rd</p>
            <p>Guwahati, Assam - 781003</p>
            <Link href='tel:+919906514212' className="mt-5 flex gap-2 items-center"><FaPhoneAlt />+91 990 651 4212</Link>
            <p>
              <a
                href="mailto:hello@alterera.net"
                className="hover:underline flex items-center gap-2"
              >
                <MdOutlineEmail /> hello@alterera.net
              </a>
            </p>
          </div>
        </div>

        {/* Right Section - Contact Form */}
        <div className="flex flex-col h-full">
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
          <form className="flex flex-col gap-4 flex-grow">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-[#15244D] text-white px-4 py-3 rounded-md focus:outline-none"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full bg-[#15244D] text-white px-4 py-3 rounded-md focus:outline-none"
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              className="w-full bg-[#15244D] text-white px-4 py-3 rounded-md focus:outline-none flex-grow"
            ></textarea>
            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-md text-white font-medium">
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Section */}
      <hr className="my-5 border-gray-700" />
      <div className="container mx-auto flex flex-col md:flex-row justify-between text-center text-sm text-gray-400 gap-2">
        <p>© {new Date().getFullYear()} - Alterera Networks Pvt. Ltd.</p>
        <div className="flex gap-6">
          <Link href="#" className="hover:underline">
            Privacy Policy
          </Link>
          <Link href="#" className="hover:underline">
            Terms of Use
          </Link>
          <Link href="#" className="hover:underline">
            Refund Policy
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
