"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Masonry from "react-masonry-css";

export default function CardGrid() {
  const [expandedCard, setExpandedCard] = useState(null);

  const cards = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    name: `Card ${i + 1}`,
    image: `https://picsum.photos/600/400?random=${i + 1}`,
  }));

  const breakpointColumnsObj = {
    default: 3,
    1024: 3,
    768: 2,
    500: 1,
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        Our Gallery
      </h1>

      <Masonry
        breakpointCols={breakpointColumnsObj}
        className="flex gap-6"
        columnClassName="space-y-6"
      >
        {cards.map((card) => {
          const isExpanded = expandedCard === card.id;

          return (
            <motion.div
              key={card.id}
              layout
              onClick={() =>
                setExpandedCard(isExpanded ? null : card.id)
              }
              className="cursor-pointer overflow-hidden rounded-2xl shadow-xl shadow-black/10 bg-gray-200 transition-all"
              transition={{
                layout: { duration: 0.5, type: "spring" },
              }}
            >
              <motion.img
                src={card.image}
                alt={card.name}
                className="w-full object-cover rounded-2xl"
                style={{
                  height: isExpanded ? 400 : 200,
                  width: "100%",
                }}
                animate={{ scale: isExpanded ? 1.05 : 1 }}
                transition={{ duration: 0.5 }}
              />

              {/* Overlay + Text */}
              <motion.div
                className="relative -mt-12 z-10 px-4 pb-4 text-white"
                animate={{
                  background:
                    isExpanded
                      ? "linear-gradient(to top, rgba(0,0,0,0.6), rgba(0,0,0,0.3), transparent)"
                      : "linear-gradient(to top, rgba(0,0,0,0.4), rgba(0,0,0,0.1), transparent)",
                }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-xl font-semibold">{card.name}</h2>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.p
                      className="text-sm mt-2 text-gray-200"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.3 }}
                    >
                      This is additional content shown when the
                      card is expanded. You can place more
                      description or links here.
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          );
        })}
      </Masonry>
    </div>
  );
}
