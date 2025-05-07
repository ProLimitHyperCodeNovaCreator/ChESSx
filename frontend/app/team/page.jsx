"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
// import { Linkedin, Mail, Instagram } from "lucide-react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TeamCards from "./teamMemberCards";
import {get} from "@/services/ApiEndPoints"; 
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const TeamPage = () => {
  // Refs for animations
  const headerRef = useRef(null);
  // const teamGridRef = useRef(null);
  const joinSectionRef = useRef(null);
  // const teamMemberRefs = useRef([]);
  const [userDetails, setUserDetails] = React.useState({});
  const [teamMembers, setTeamMembers] = React.useState([]);
  const [editing, setEditing] = React.useState(false);

  useEffect(()=>{
    const init = async () => {
      const [userData, teamData] = await Promise.all([
        get("/user/user"),
        get("/user/showteam"),
      ]);
      console.log(teamData.data.team);
      console.log(userData.data.user);
      setUserDetails(userData.data.user);
      setTeamMembers(teamData.data.team);
    }
    init();
  },[]);

  // Register ScrollTrigger plugin
  useEffect(() => {
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }
  }, []);
  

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
      <div className="md:absolute rounded-full overflow-hidden md:top-8 md:left-8 z-10 flex items-center justify-center">
        <div className="w-120 h-auto rounded-full overflow-hidden">
          <Image src="/Logo.png" alt="ChESSx Logo" width={120} height={60} />
        </div>
      </div>

      {/* Header Section */}
      <div ref={headerRef} className="max-w-7xl mx-auto md:mb-20 mb-8 mt-6 text-center ">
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
      <div className="flex justify-center absolute md:top-16 md:right-8 top-6 right-4">
        {(userDetails && userDetails.role === "admin") && (
          <div className="flex items-center space-x-2">
            <Label htmlFor="edit-mode">{editing ? "Edit Mode" : "View Mode"}</Label>
            <Switch checked={editing} onCheckedChange={() => setEditing(!editing)} id="edit-mode" />
          </div>
        )}
      </div>
      

      {/* Team Grid */}
      <TeamCards team={teamMembers} edit={editing} setTeam={setTeamMembers}/>
  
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
