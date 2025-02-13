import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";

const footerData = {
  company: {
    logo: "/assets/logo/logo-w.svg",
    address: "2nd Floor, Orion Towers, GS Rd Guwahati, Assam - 781003",
    email: "hello@alterera.net",
    phone: "+91 990 651 4212",
    socialLinks: [
      { icon: FaFacebook, url: "https://facebook.com" },
      { icon: FaTwitter, url: "https://twitter.com" },
      { icon: FaLinkedin, url: "https://linkedin.com" },
      { icon: FaInstagram, url: "https://instagram.com" },
    ],
  },
  links: [
    {
      title: "Services",
      items: ["AI Services", "Software Development", "Cloud Solutions", "Cybersecurity"],
    },
    {
      title: "Company",
      items: ["About Us", "Careers", "Press", "Blog"],
    },
    {
      title: "Resources",
      items: ["Documentation", "Community", "Help Center", "Contact Support"],
    },
  ],
  copyright: "© 2025. Alterera Networks Private Limited.",
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-6 px-5 md:px-36">
      <div className="container">
        {/* Grid Layout for Desktop, Stack for Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1 - Logo & Contact */}
          <div>
            <Image src={footerData.company.logo} alt="Company Logo" height={100} width={200} className="mb-4" />
            <p className="text-gray-400">{footerData.company.address}</p>
            <p className="text-gray-400 mt-1">Email: {footerData.company.email}</p>
            <Link href={`tel:${footerData.company.phone}`} className="text-gray-400 mt-1">Phone: {footerData.company.phone}</Link>
            {/* Social Icons */}
            <div className="flex space-x-4 mt-4">
              {footerData.company.socialLinks.map((social, index) => (
                <Link key={index} href={social.url} className="text-gray-400 hover:text-white">
                  <social.icon size={20} />
                </Link>
              ))}
            </div>
          </div>

          {/* Dynamic Columns for Links */}
          {footerData.links.map((section, index) => (
            <div key={index}>
              <h3 className="text-lg font-semibold mb-3">{section.title}</h3>
              <ul className="text-gray-400 space-y-2">
                {section.items.map((item, i) => (
                  <li key={i} className="hover:text-white cursor-pointer">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright Section */}
        <div className=" text-gray-400 text-sm mt-8 pt-4">
          {footerData.copyright}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
