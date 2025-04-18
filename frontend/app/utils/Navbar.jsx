"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useState, useEffect, useMemo } from "react";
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
import { Menu } from "lucide-react";
import { get } from "@/services/ApiEndPoints";

const Navbar = () => {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // Track menu state
  const [UserDetails, setUserDetails] = useState({}); // State to store user details
  const [liveStatus, setLiveStatus] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const [useRes, liveStatus] = await Promise.all([
          get("/user/user"),
          get("/user/getLiveStatus"),
        ]);
        if (useRes.status === 200) {
          setUserDetails(useRes.data.user);
        } else {
          console.error("Failed to fetch user data:", useRes.statusText);
        }
        if (liveStatus.status === 200) {
          setLiveStatus(liveStatus.data.liveStatus);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };
    fetchUser();
    const handleScroll = () => setHasScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = useMemo(() => {
    const Links = [
      { href: "/", label: "Home" },
      { href: "/events", label: "Events" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact" },
      { href: "/team", label: "Team" },
    ];

    if(UserDetails?.role === "admin" || liveStatus){
      Links.push({ href: "/order", label: "Shop" });
    }

    if (UserDetails?.role === "admin") {
      Links.push({ href: "/showUsers", label: "Show Users" });
    }


    return Links;
  }, [UserDetails?.role]);

  return (
    <nav
      className={cn(
        "fixed left-1/2 transform -translate-x-1/2 transition-all duration-300 ease-in-out",
        "min-w-11/12 sm:min-w-[42vw] md:min-w-[80vw] lg:min-w-[65vw] xl:min-w-[45vw] 2xl:min-w-[45vw] backdrop-blur-md bg-black/40 rounded-full shadow-lg",
        "px-4 py-3 flex justify-between items-center",
        hasScrolled
          ? "top-5 opacity-100"
          : "top-0 opacity-0 -translate-y-3 pointer-events-none",
        menuOpen ? "z-[1008]" : "z-[1001]" // Set z-index to 0 when menu is open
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

      {/* Mobile Menu */}
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-yellow-500"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent
          side="right"
          aria-describedby={undefined}
          className="bg-gray-900 text-white py-10 z-[1010]"
        >
          <SheetHeader>
            <SheetTitle className="text-2xl text-yellow-300 absolute left-0 px-10">
              Menu
            </SheetTitle>
          </SheetHeader>
          <div className="flex flex-col space-y-4 px-5 mt-16">
            {navLinks.map(({ href, label }) => (
              <SheetClose asChild key={href}>
                <Link href={href} className="py-2 hover:text-orange-200">
                  {label}
                </Link>
              </SheetClose>
            ))}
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
