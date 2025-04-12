"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { Linkedin, Mail, Instagram } from "lucide-react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const TeamPage = () => {
  // Refs for animations
  const headerRef = useRef(null);
  const teamGridRef = useRef(null);
  const joinSectionRef = useRef(null);
  const teamMemberRefs = useRef([]);

  // Register ScrollTrigger plugin
  useEffect(() => {
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }
  }, []);

  // Team member data
  const teamMembers = [
    {
      name: "Dr. Sanjay Kumar",
      role: "Faculty Advisor",
      image: "/api/placeholder/400/400",
      linkedin: "https://linkedin.com",
      email: "mailto:sanjay@iitp.ac.in",
      instagram: "https://instagram.com",
    },
    {
      name: "Rahul Sharma",
      role: "President",
      image: "/api/placeholder/400/400",
      linkedin: "https://linkedin.com",
      email: "mailto:rahul@chessx.iitp.ac.in",
      instagram: "https://instagram.com",
    },
    {
      name: "Priya Patel",
      role: "Vice President",
      image: "/api/placeholder/400/400",
      linkedin: "https://linkedin.com",
      email: "mailto:priya@chessx.iitp.ac.in",
      instagram: "https://instagram.com",
    },
    {
      name: "Amit Singh",
      role: "Secretary",
      image: "/api/placeholder/400/400",
      linkedin: "https://linkedin.com",
      email: "mailto:amit@chessx.iitp.ac.in",
      instagram: "https://instagram.com",
    },
    {
      name: "Neha Gupta",
      role: "Treasurer",
      image: "/api/placeholder/400/400",
      linkedin: "https://linkedin.com",
      email: "mailto:neha@chessx.iitp.ac.in",
      instagram: "https://instagram.com",
    },
    {
      name: "Vikram Reddy",
      role: "Technical Head",
      image: "/api/placeholder/400/400",
      linkedin: "https://linkedin.com",
      email: "mailto:vikram@chessx.iitp.ac.in",
      instagram: "https://instagram.com",
    },
    {
      name: "Ananya Joshi",
      role: "Events Coordinator",
      image: "/api/placeholder/400/400",
      linkedin: "https://linkedin.com",
      email: "mailto:ananya@chessx.iitp.ac.in",
      instagram: "https://instagram.com",
    },
    {
      name: "Rohan Verma",
      role: "Public Relations",
      image: "/api/placeholder/400/400",
      linkedin: "https://linkedin.com",
      email: "mailto:rohan@chessx.iitp.ac.in",
      instagram: "https://instagram.com",
    },
  ];

  // Initialize animations
  useEffect(() => {
    // Header animation
    gsap.from(headerRef.current.children, {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",
    });

    // Team members animation with ScrollTrigger
    teamMemberRefs.current.forEach((member, index) => {
      gsap.fromTo(
        member,
        {
          y: 50,
          opacity: 0,
          scale: 0.9,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: member,
            start: "top bottom-=100",
            toggleActions: "play none none none",
          },
          delay: (index % 4) * 0.1, // Stagger effect by row
        }
      );
    });

    // Join section animation
    gsap.fromTo(
      joinSectionRef.current,
      {
        y: 80,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: joinSectionRef.current,
          start: "top bottom-=150",
          toggleActions: "play none none none",
        },
      }
    );

    // Floating animation for decorative elements
    gsap.to(".decorative-orb", {
      y: 15,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <div className="bg-black min-h-screen text-white py-16 px-4 relative overflow-hidden">
      {/* Logo */}
      <div className="absolute top-8 left-8 z-10">
        <Image src="/Logo.png" alt="ChESSx Logo" width={120} height={60} />
      </div>

      {/* Header Section */}
      <div ref={headerRef} className="max-w-7xl mx-auto mb-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-500">
            Our Team
          </span>
        </h1>
        <div className="h-1 w-20 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto mb-6"></div>
        <p className="text-gray-300 max-w-2xl mx-auto text-lg">
          Meet the dedicated individuals working together to advance chemical
          engineering at IIT Patna.
        </p>
      </div>

      {/* Team Grid */}
      <div ref={teamGridRef} className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              ref={(el) => (teamMemberRefs.current[index] = el)}
              className="bg-gradient-to-b from-black to-gray-900 border border-gray-800 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-orange-500/20 team-card"
            >
              <div className="relative">
                <div className="aspect-square overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={400}
                    height={400}
                    className="object-cover w-full h-full transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
              </div>

              <div className="p-6">
                <h3 className="font-bold text-xl mb-1">{member.name}</h3>
                <p className="text-orange-400 font-medium mb-4">
                  {member.role}
                </p>

                <div className="flex space-x-3">
                  <Link
                    href={member.linkedin}
                    className="w-8 h-8 rounded-full bg-white/5 hover:bg-orange-500/20 flex items-center justify-center border border-white/10 transition-colors duration-300"
                  >
                    <Linkedin size={16} className="text-orange-400" />
                  </Link>
                  <Link
                    href={member.email}
                    className="w-8 h-8 rounded-full bg-white/5 hover:bg-orange-500/20 flex items-center justify-center border border-white/10 transition-colors duration-300"
                  >
                    <Mail size={16} className="text-orange-400" />
                  </Link>
                  <Link
                    href={member.instagram}
                    className="w-8 h-8 rounded-full bg-white/5 hover:bg-orange-500/20 flex items-center justify-center border border-white/10 transition-colors duration-300"
                  >
                    <Instagram size={16} className="text-orange-400" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Join Us Section */}
      <div
        ref={joinSectionRef}
        className="max-w-4xl mx-auto mt-24 text-center px-4"
      >
        <div className="bg-gradient-to-r from-gray-900 to-black border border-gray-800 rounded-2xl p-8 md:p-12 relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute -left-20 -top-20 w-40 h-40 bg-yellow-500/10 blur-3xl rounded-full decorative-orb"></div>
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-orange-500/10 blur-3xl rounded-full decorative-orb"></div>

          <h2 className="text-2xl md:text-3xl font-bold mb-4 relative z-10">
            Interested in Following Our Society?
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto relative z-10">
            We're always looking for passionate chemical engineering students to
            Connect with ChESSx. Stay updated by connecting to our society.
          </p>
          <Link
            href="https://www.linkedin.com/company/chemical-engineering-students-society-chessx-iit-patna/"
            target="_blank"
            className="inline-block px-8 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-semibold rounded-lg shadow-lg hover:shadow-orange-500/30 transition-all duration-300 hover:-translate-y-1 relative z-10"
          >
            Connect Now
          </Link>
        </div>
      </div>

      {/* Decorative Background Elements */}
      <div className="fixed -left-64 top-1/4 w-96 h-96 bg-yellow-500/5 blur-3xl rounded-full decorative-orb"></div>
      <div className="fixed -right-64 bottom-1/4 w-96 h-96 bg-orange-500/5 blur-3xl rounded-full decorative-orb"></div>
    </div>
  );
};

export default TeamPage;
