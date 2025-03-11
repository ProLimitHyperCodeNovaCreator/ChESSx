"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setHasScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/events", label: "Events" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
    { href: "/team", label: "Team" },
  ];

  return (
    <nav
      className={cn(
        "fixed left-1/2 transform -translate-x-1/2 transition-all duration-300 ease-in-out z-[1007]",
        "w-11/12 sm:w-4/5 md:w-3/4 lg:w-2/3 xl:w-1/2 2xl:w-2/5 backdrop-blur-md bg-black/40 rounded-full shadow-lg",
        "px-4 py-3 flex justify-between items-center",
        hasScrolled
          ? "top-5 opacity-100"
          : "top-0 opacity-0 -translate-y-3 pointer-events-none"
      )}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center space-x-2">
        <div className="relative h-8 w-8">
          <Image
            src="/Logo.png"
            fill
            sizes="32px"
            className="rounded-full object-cover"
            alt="Logo"
            priority
          />
        </div>
        <span className="text-lg md:text-xl font-serif font-medium text-white">
          ChESS<span className="text-yellow-500">xIITP</span>
        </span>
      </Link>

      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="md:hidden text-yellow-500">
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" aria-describedby={undefined} className="bg-gray-900 text-white py-10">
          <SheetHeader>
            <SheetTitle className="text-2xl text-yellow-300 absolute left-0 px-10">Menu</SheetTitle>
          </SheetHeader>
          <div className="flex flex-col space-y-4 px-5 mt-16">
            <SheetClose asChild>
              <Link href="/" className="py-2 hover:text-orange-200">
                Home
              </Link>
            </SheetClose>
            <SheetClose asChild>
              <Link href="/about" className="py-2 hover:text-orange-200">
                About
              </Link>
            </SheetClose>
            <SheetClose asChild>
              <Link href="/events" className="py-2 hover:text-orange-200">
                Events
              </Link>
            </SheetClose>
            <SheetClose asChild>
              <Link href="/blog" className="py-2 hover:text-orange-200">
                Blog
              </Link>
            </SheetClose>
            <SheetClose asChild>
              <Link href="/contact" className="py-2 hover:text-orange-200">
                Contact
              </Link>
            </SheetClose>
            <SheetClose  asChild>
              <Link href="/team" className="py-2 hover:text-orange-200">
                Team
              </Link>
            </SheetClose>
          </div>
        </SheetContent>
      </Sheet>

      {/* Desktop Nav */}
      <div className="hidden md:flex space-x-6">
        {navLinks.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="text-white hover:text-yellow-400 transition-colors duration-200"
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
