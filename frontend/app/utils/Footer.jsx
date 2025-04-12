"use client";

import React from "react";
import Link from "next/link";
import { Instagram, Facebook, Linkedin, Twitter } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";

const Footer = () => {
  const pathname = usePathname();

  // Function to determine the correct href for navigation links
  const getHref = (anchor) => {
    // If we're on the homepage, use anchor links
    if (pathname === "/") {
      return anchor;
    }
    // If we're on any other page, redirect to home page with anchor
    return `/${anchor}`;
  };

  return (
    <footer className="bg-black pt-16 pb-8 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 px-5 text-center md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          <div>
            <div className="flex items-center justify-center mb-6">
              <Image
                src="/Logo.png"
                width={10}
                height={10}
                alt="ChESSx"
                className="w-10 h-10 rounded-full border-[3px] border-orange-400 bg-gradient-to-r from-yellow-400 to-orange-500 mr-3 flex items-center justify-center"
              />
              <h3 className="text-xl font-bold text-white">ChESSx</h3>
            </div>
            <p className="text-gray-400 mb-6">
              Empowering chemical engineering students through industry
              connections, technical knowledge, and professional development.
            </p>
            <div className="flex justify-center space-x-4 ">
              <Link
                href="/"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center border border-white/10 transition-colors"
              >
                <Facebook size={18} className="text-orange-400" />
              </Link>
              <Link
                href="/"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center border border-white/10 transition-colors"
              >
                <Instagram size={18} className="text-orange-400" />
              </Link>
              <Link
                href="https://www.linkedin.com/company/chemical-engineering-students-society-chessx-iit-patna/"
                target="_blank"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center border border-white/10 transition-colors"
              >
                <Linkedin size={18} className="text-orange-400" />
              </Link>
              <Link
                href="/"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center border border-white/10 transition-colors"
              >
                <Twitter size={18} className="text-orange-400" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-yellow-400 mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href={getHref("#about")}
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href={getHref("#events")}
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  Events
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  Resources
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-yellow-400 mb-6">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex lg:flex-col  space-x-1 justify-center ">
                <span className="text-gray-300">Department of Chemical </span>
                <span className="text-gray-300">Engineering, IIT Patna</span>
              </li>
              <li>
                <Link
                  href="mailto:chessx@iitp.ac.in"
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  chessx@iitp.ac.in
                </Link>
              </li>
              <li>
                <Link
                  href="tel:9769565878"
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  +91 9769565878
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-yellow-400 mb-6">
              Stay Updated
            </h3>
            <p className="text-gray-400 mb-4">
              Subscribe to our LinkedIn for the latest events and opportunities.
            </p>
            <Link
              href="https://www.linkedin.com/company/chemical-engineering-students-society-chessx-iit-patna/"
              target="_blank"
              className="md:px-8 md:py-3 py-2 px-3 text-sm bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-semibold rounded-lg shadow-lg hover:shadow-orange-500/20 transition duration-300 transform"
            >
              <span>Connect</span>
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm">
          <p className="text-gray-500 mb-4 md:mb-0">
            © {new Date().getFullYear()} Chemical Engineering Student Society.
            All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link
              href="/privacy"
              className="text-gray-400 hover:text-yellow-400 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-gray-400 hover:text-yellow-400 transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/cookies"
              className="text-gray-400 hover:text-yellow-400 transition-colors"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute left-0 bottom-0 w-32 h-32 bg-yellow-500/5 blur-3xl rounded-full"></div>
      <div className="absolute right-0 bottom-10 w-48 h-48 bg-orange-500/5 blur-3xl rounded-full"></div>
    </footer>
  );
};

export default Footer;
