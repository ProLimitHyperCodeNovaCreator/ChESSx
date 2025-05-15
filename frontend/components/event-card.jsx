"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import { Calendar, MapPin, ChevronDown, ChevronUp } from "lucide-react"

export default function EventCard({ event, index, isExpanded, onClick }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <motion.div
      ref={ref}
      layout
      className={`bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg transition-all duration-300 ${
        isExpanded ? "md:col-span-2 lg:col-span-3 row-span-2" : ""
      }`}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: "easeOut",
      }}
      onClick={onClick}
      style={{
        cursor: "pointer",
        minHeight: isExpanded ? "auto" : "auto",
      }}
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={event.image || "/placeholder.svg"}
          alt={event.title}
          fill
          className="object-cover transition-transform duration-500 hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-0 right-0 m-2">
          <span className="inline-block bg-violet-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
            {event.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-bold mb-2 text-slate-800 dark:text-white">{event.title}</h3>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="text-slate-500 dark:text-slate-400"
          >
            {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </motion.div>
        </div>

        <div className="flex items-center text-slate-500 dark:text-slate-400 mb-2">
          <Calendar size={16} className="mr-2" />
          <span className="text-sm">{event.date}</span>
        </div>

        <div className="flex items-center text-slate-500 dark:text-slate-400 mb-4">
          <MapPin size={16} className="mr-2" />
          <span className="text-sm">{event.location}</span>
        </div>

        <p className="text-slate-600 dark:text-slate-300 mb-4">{event.description}</p>

        {isExpanded && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
              <h4 className="text-lg font-semibold mb-2 text-slate-800 dark:text-white">Event Details</h4>
              <p className="text-slate-600 dark:text-slate-300">{event.details}</p>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
