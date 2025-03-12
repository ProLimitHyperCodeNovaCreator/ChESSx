"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { MapPin } from "lucide-react";
import toast from "react-hot-toast"; // we use it after backend added
import { UserData } from "../context/userConcernContext";
import ContactInfo from "@/components/Contact/ContactInfo";
import MapLocation from "@/components/Contact/MapLocation";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const { userMessage } = UserData();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await userMessage(
        formData.name,
        formData.email,
        formData.subject,
        formData.message
      );
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      toast.error("Something went wrong. Please try again later.");
      // console.error(error);
    }
  };

  return (
    <div className="relative min-h-screen bg-gray-900 text-white px-4 py-12 overflow-hidden">
      {/* gradient effect diya hai background theme ke according */}
      <div className="absolute inset-0 md:bg-[radial-gradient(circle_at_top_left,_rgba(255,115,0,0.3),_transparent_50%)]"></div>
      <div className="absolute inset-0 md:bg-[radial-gradient(circle_at_bottom_right,_rgba(255,180,0,0.2),_transparent_50%)]"></div>

      <div className="max-w-7xl mx-auto relative z-[1000]">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            Get in <span className="text-yellow-400">Touch</span>
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            We'd love to hear from you. Fill out the form below and our team
            will get back to you as soon as possible.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 ">
          {/* Contact Form */}
          <Card className="bg-gray-800 border border-yellow-400">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-white">
                Send us a message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6 text-lg">
                <div>
                  <Label htmlFor="name" className="text-white">
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    className="bg-gray-700 border-gray-600 placeholder:text-slate-400  text-yellow-300 tracking-wide focus:border-yellow-400"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-white">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    className="bg-gray-700 border-gray-600 text-yellow-300 tracking-wide focus:border-yellow-400 placeholder:text-slate-400"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="subject" className="text-white">
                    Subject
                  </Label>
                  <Input
                    id="subject"
                    placeholder="How can we help you?"
                    className="bg-gray-700 border-gray-600 text-yellow-300 tracking-wide focus:border-yellow-400 placeholder:text-slate-400"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="message" className="text-white">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Type your message here..."
                    rows={5}
                    className="bg-gray-700 resize-none  text-yellow-300 tracking-wide border-gray-600 placeholder:text-slate-400 focus:border-yellow-400"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-yellow-500 text-black hover:bg-yellow-600"
                >
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-8">
            {/* Contact Information */}
            <ContactInfo />
            {/* Map Section later we add map location of iitp if needed */}
            <MapLocation />
          </div>
          
        </div>
      </div>
    </div>
  );
}
