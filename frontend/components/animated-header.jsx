"use client"

import { motion } from "framer-motion"

export default function AnimatedHeader() {
  const titleVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  }

  const subtitleVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.3,
        duration: 0.8,
      },
    },
  }

  const decorationVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        delay: 0.5,
        duration: 1.5,
        ease: "easeInOut",
      },
    },
  }

  return (
    <div className="text-center mb-16 relative">
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        initial="hidden"
        animate="visible"
      >
        <svg width="200" height="200" viewBox="0 0 200 200" className="absolute opacity-10 dark:opacity-5">
          <motion.circle
            cx="100"
            cy="100"
            r="80"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            variants={decorationVariants}
            className="text-violet-500"
          />
          <motion.path
            d="M40,100 C40,60 160,60 160,100 C160,140 40,140 40,100 Z"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            variants={decorationVariants}
            className="text-violet-500"
          />
        </svg>
      </motion.div>

      <motion.h1
        className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-400"
        variants={titleVariants}
        initial="hidden"
        animate="visible"
      >
        Club Events
      </motion.h1>

      <motion.p
        className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto"
        variants={subtitleVariants}
        initial="hidden"
        animate="visible"
      >
        Discover our exciting events and activities
      </motion.p>
    </div>
  )
}
