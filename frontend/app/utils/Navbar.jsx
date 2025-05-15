"use client";

import { useRef, useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import { gsap } from "gsap/dist/gsap";
import { ScrollToPlugin } from "gsap/dist/ScrollToPlugin";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/helpers/isomorphicEffect";
import { get } from "@/services/ApiEndPoints";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { toast } from "react-hot-toast";

gsap.registerPlugin(ScrollToPlugin, ScrollTrigger);

const Navbar = () => {
  const navRef = useRef();
  const [navBackground, setNavBackground] = useState("bg-black");
  const [enableTransition, setEnableTransition] = useState(false);
  const [liveStatus, setLiveStatus] = useState(false);
  const [userDetails, setUserDetails] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(null);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const prevScrollY = useRef(0);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const [useRes, liveStatus] = await Promise.all([
          get("/user/user"),
          get("/user/getLiveStatus"),
        ]);

        if (useRes.status === 200) {
          setUserDetails(useRes.data.user);
          setIsLoggedIn(true);
        }

        if (liveStatus.status === 200) {
          setLiveStatus(liveStatus.data.liveStatus);
        }
      } catch (error) {
        if (error.response?.status === 401) {
          setIsLoggedIn(false);
        } else {
          console.error("Error fetching user data:", error);
        }
      }
    };

    fetchUser();
    const handleScroll = () => setHasScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = useMemo(() => {
    if (isLoggedIn === false) {
      return [{ href: "/login", label: "Login" }];
    }

    const Links = [
      { href: "/", label: "Home" },
      { href: "/events", label: "Events" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact" },
      { href: "/team", label: "Team" },
      { href: "/eventsGallery", label: "Events Gallery" },
    ];

    if (userDetails?.role === "admin" || liveStatus) {
      Links.push({ href: "/order", label: "Shop" });
    }

    if (userDetails?.role === "admin") {
      Links.push({ href: "/showUsers", label: "Show Users" });
    }

    return Links;
  }, [userDetails?.role, liveStatus, isLoggedIn]);

  useIsomorphicLayoutEffect(() => {
    if (!navRef.current) return;

    const navElement = navRef.current;
    
    gsap.set(navElement, { 
      y: 0,
      opacity: 1
    });

    let lastScrollY = 0;
    let ticking = false;

    const updateNavbar = () => {
      const currentScrollY = window.scrollY;
      const scrollDirection = currentScrollY > lastScrollY ? 'down' : 'up';
      lastScrollY = currentScrollY;
      
      const isTop = currentScrollY < 50;

      setNavBackground(
        currentScrollY > 50 ? "bg-black/80 backdrop-blur-sm" : "bg-black"
      );

      gsap.to(navElement, {
        height: isTop ? "5rem" : "4rem",
        padding: isTop ? "1rem 0" : "0.5rem 0",
        duration: 0.3,
        ease: "power1.out"
      });

      if (scrollDirection === 'down' && currentScrollY > 100) {
        gsap.to(navElement, {
          y: -80,
          duration: 0.3,
          ease: "power1.out"
        });
      } else if (scrollDirection === 'up' || currentScrollY < 100) {
        gsap.to(navElement, {
          y: 0,
          duration: 0.3,
          ease: "power1.out"
        });
      }
      
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateNavbar);
        ticking = true;
      }
    };

    gsap.from(navElement, {
      opacity: 0,
      y: -20,
      duration: 0.8,
      delay: 0.5,
      ease: "power3.out"
    });

    window.addEventListener('scroll', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      ScrollTrigger.killAll();

    };
  }, []);
  
  const handleLogoClick = (event) => {
    if (pathname === "/") {
      event.preventDefault();

      if (window.scrollY !== 0) {
        gsap.to(window, {
          duration: 1,
          scrollTo: { y: 0, autoKill: false },
          ease: "expo.inOut",
        });
      }
    } else {
      router.push("/");
    }
  };

  const handleLogout = useCallback(async () => {
    try {
      const request = await get("/api/auth/logout");
      if (request.status === 200) {
        toast.success("Logout Successful");
        router.push("/login");
      }
    } catch (error) {
      console.log(error);
    }
  }, [router]);

  if (isLoggedIn === false && !userDetails) {
    return null;
  }

  return (
    <>
      <nav
        id="navbar"
        ref={navRef}
        style={{ opacity: 0 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all ${
          enableTransition ? "backdrop-blur-sm" : ""
        } ${navBackground}`}
        role="navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex justify-between items-center h-full">
            <Link
              href="/"
              className="flex items-center space-x-3 group"
              onClick={handleLogoClick}
            >
              <div className="relative h-10 w-10 transition-transform duration-300 group-hover:scale-110">
                <Image
                  src="/Logo.png"
                  fill
                  sizes="64px"
                  className="rounded-full object-cover"
                  alt="ChESSx IITP Logo"
                  priority
                />
              </div>
              <span className="text-xl font-serif font-semibold text-white group-hover:text-yellow-400 transition-colors duration-300">
                ChESS<span className="text-yellow-500">x</span>
                <span className="text-white">IITP</span>
              </span>
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="relative text-white hover:text-yellow-400 transition-colors duration-300 px-1 py-2 text-sm font-medium"
                >
                  {label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-500 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}

              {isLoggedIn && (
                <button
                  onClick={() => handleLogout()}
                  className="ml-4 px-4 py-2 rounded-md bg-transparent border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-white transition-colors duration-300 text-sm font-medium"
                >
                  Logout
                </button>
              )}
            </div>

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
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
