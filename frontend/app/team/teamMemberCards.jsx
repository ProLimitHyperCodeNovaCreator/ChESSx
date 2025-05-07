"use client";

import React, { useEffect, useRef } from "react";
import { Linkedin, Mail, Instagram } from "lucide-react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CreateTeam }  from "./DialogueProvider";
import { deleteRequest } from "@/services/ApiEndPoints";
import toast from "react-hot-toast";
import { UpdateTeam } from "./updateDialogueProvider";

const TeamCard = (props) => {
      const teamGridRef = useRef(null);
      const teamMemberRefs = useRef([]);
      let setTeamMembers = props.setTeam;

      const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this team member?");
        if (!confirmDelete) return;
        try {
          const response = await deleteRequest(`/admin/deleteTeam/${id}`);
          if (response.status === 200) {
            toast.success("Team member deleted successfully!");
            setTeamMembers(prev => prev.filter(member => member._id !== id));
            console.log("Team member deleted successfully:", response.data);
          } else {  
            console.error("Failed to delete team member:", response.statusText);
          }
        } catch (error) {
          console.error("Error deleting team member:", error);
          toast.error("Error deleting team member. Please try again.");
        }
      };
      
      useEffect(() => {
        if (typeof window !== "undefined") {
          gsap.registerPlugin(ScrollTrigger);
        }
      }, []);

      const teamMembers = props.team || [];

      useEffect(() => {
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
      },[]);

return (
    <div ref={teamGridRef} className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={member._id || index}
              ref={(el) => (teamMemberRefs.current[index] = el)}
              className="relative bg-gradient-to-b from-black to-gray-900 border border-gray-800 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-orange-500/20 team-card"
            >
              {props.edit && (
                <div className="absolute top-2 right-2 z-10 flex gap-2">
                <UpdateTeam member={member}/>
                <button
                  onClick={()=>{handleDelete(member._id)}}
                  className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white font-extrabold text-3xl shadow-md hover:bg-red-500/70 transition"
                >
                  ×
                </button>
                </div>
              )}
              <div className="relative">
                <div className="aspect-square overflow-hidden">
                  <img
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
                  {member.designation}
                </p>

                <div className="flex space-x-3">
                  {member.linkedInUrl && (
                    <Link
                    href={member.linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-white/5 hover:bg-orange-500/20 flex items-center justify-center border border-white/10 transition-colors duration-300"
                    >
                      <Linkedin size={16} className="text-orange-400" />
                    </Link>
                  )}
                  {member.email && (
                    <Link
                    href={`mailto:${member.email}`}
                    className="w-8 h-8 rounded-full bg-white/5 hover:bg-orange-500/20 flex items-center justify-center border border-white/10 transition-colors duration-300"
                    >
                      <Mail size={16} className="text-orange-400" />
                    </Link>
                  )}
                  {member.instagramUrl && (
                    <Link
                    href={member.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-white/5 hover:bg-orange-500/20 flex items-center justify-center border border-white/10 transition-colors duration-300"
                    >
                      <Instagram size={16} className="text-orange-400" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
          {props.edit && <CreateTeam/>}
        </div>
      </div>
);
};

export default TeamCard;
