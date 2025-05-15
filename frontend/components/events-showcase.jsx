"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedHeader from "./animated-header";
import EventCard from "./event-card";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

// Sample event data
const events = [
  {
    id: 1,
    title: "Annual Tech Conference",
    date: "June 15, 2025",
    image: "/Logo.png",
    description:
      "Join us for a day of inspiring talks, workshops, and networking with industry leaders.",
    location: "Main Campus Auditorium",
    category: "Conference",
    details:
      "This flagship event brings together tech enthusiasts, professionals, and industry leaders for a full day of learning and networking. The conference will feature keynote speeches, panel discussions, interactive workshops, and networking sessions. Don't miss this opportunity to stay updated with the latest trends and connect with like-minded individuals in the tech community.",
  },
  {
    id: 2,
    title: "Hackathon 2025",
    date: "July 8-10, 2025",
    image: "/Logo.png",
    description:
      "48 hours of coding, collaboration, and creativity. Build something amazing with your team!",
    location: "Innovation Hub",
    category: "Competition",
    details:
      "Put your coding skills to the test in this intensive 48-hour hackathon. Form a team of up to 4 members and tackle real-world challenges. Mentors will be available throughout the event to provide guidance. Prizes will be awarded for the most innovative, impactful, and technically impressive projects. Food, drinks, and plenty of caffeine will be provided!",
  },
  {
    id: 3,
    title: "Workshop: AI Fundamentals",
    date: "May 22, 2025",
    image: "/Logo.png",
    description:
      "Learn the basics of artificial intelligence and machine learning in this hands-on workshop.",
    location: "Tech Lab 101",
    category: "Workshop",
    details:
      "This beginner-friendly workshop will introduce you to the fundamental concepts of artificial intelligence and machine learning. Through hands-on exercises, you'll learn about different types of machine learning algorithms, data preprocessing techniques, and how to implement basic AI models. By the end of the workshop, you'll have built your first AI application. No prior experience required, but basic programming knowledge is recommended.",
  },
  {
    id: 4,
    title: "Networking Mixer",
    date: "April 30, 2025",
    image: "/Logo.png",
    description:
      "Connect with fellow members and industry professionals in a casual setting.",
    location: "Student Center",
    category: "Social",
    details:
      "Expand your professional network at our casual networking mixer. This event provides a relaxed environment to meet fellow club members, alumni, and industry professionals. Light refreshments will be served, and there will be structured networking activities to help break the ice. Bring your business cards and be ready to make meaningful connections that could shape your future career.",
  },
  {
    id: 5,
    title: "Guest Speaker: Tech Innovation",
    date: "August 5, 2025",
    image: "/Logo.png",
    description:
      "Hear from a leading innovator about the future of technology and its impact on society.",
    location: "Virtual Event",
    category: "Seminar",
    details:
      "Join us for an inspiring talk by a renowned tech innovator who will share insights on emerging technologies and their potential impact on society. The presentation will be followed by a Q&A session where you can ask questions and engage in discussions. This virtual event will be accessible worldwide, and a recording will be available afterward for those who cannot attend live.",
  },
  {
    id: 6,
    title: "Code Review Session",
    date: "May 18, 2025",
    image: "/Logo.png",
    description:
      "Bring your projects for feedback and improvement suggestions from peers and mentors.",
    location: "Collaboration Space",
    category: "Workshop",
    details:
      "Improve your coding skills and project quality through constructive feedback. In this collaborative session, you'll have the opportunity to present your code to peers and experienced mentors who will provide suggestions for improvement. Learn best practices, discover new approaches, and identify potential issues in your projects. You can bring any type of software project, from web applications to mobile apps and more.",
  },
];

export default function EventsShowcase() {
  const { theme, setTheme } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [expandedId, setExpandedId] = useState(null);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const handleCardClick = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const filteredEvents = selectedCategory
    ? events.filter((event) => event.category === selectedCategory)
    : events;

  const categories = Array.from(new Set(events.map((event) => event.category)));

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex justify-end mb-4">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full relative top-9 bg-slate-200 dark:bg-slate-800 shadow-md"
          aria-label="Toggle theme"
          suppressHydrationWarning
        >
          <span className="inline-block h-4 w-6">
            <Sun className="hidden dark:block" size={20} />
            <Moon className="block dark:hidden" size={20} />
          </span>
        </button>
      </div>

      <AnimatedHeader />

      <motion.div
        className="flex flex-wrap gap-2 justify-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <button
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            selectedCategory === null
              ? "bg-violet-600 text-white shadow-lg shadow-violet-200 dark:shadow-violet-900/20"
              : "bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          }`}
          onClick={() => setSelectedCategory(null)}
        >
          All Events
        </button>
        {categories.map((category) => (
          <button
            key={category}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selectedCategory === category
                ? "bg-violet-600 text-white shadow-lg shadow-violet-200 dark:shadow-violet-900/20"
                : "bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        layout
      >
        {filteredEvents.map((event, index) => (
          <EventCard
            key={event.id}
            event={event}
            index={index}
            isExpanded={expandedId === event.id}
            onClick={() => handleCardClick(event.id)}
          />
        ))}
      </motion.div>
    </div>
  );
}
