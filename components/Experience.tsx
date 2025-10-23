'use client'
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { workExperience } from "@/data";

const Experience = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="w-full py-20 bg-[#04071D]">
      {/* Heading */}
      <h1 className="font-extrabold text-4xl md:text-5xl text-center text-white">
        My <span className="text-purple">work experience</span>
      </h1>

      {/* Flex container with manual wrapping */}
      <div className="mt-16 flex flex-wrap justify-center gap-8 max-w-7xl mx-auto px-6">
        {workExperience.map((card, idx) => (
          <div
            key={card.id}
            className="relative group cursor-pointer w-full lg:w-[calc(50%-16px)] min-h-[200px]"
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {/* Animated background on hover */}
            <AnimatePresence>
              {hoveredIndex === idx && (
                <motion.span
                  layoutId="hoverBackground"
                  className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-500/20 via-indigo-500/10 to-transparent blur-xl"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1, transition: { duration: 0.3 } }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
                />
              )}
            </AnimatePresence>

            {/* Card */}
            <div
              className={cn(
                "relative z-10 rounded-3xl h-full w-full p-6 transition-all duration-300",
                "bg-[#050B2B] border border-white/10 hover:border-purple-400/30",
                "hover:shadow-[0_0_25px_rgba(168,85,247,0.3)]"
              )}
            >
              <div className="flex flex-col lg:flex-row lg:items-start gap-6 h-full">
                <img
                  src={card.thumbnail}
                  alt={card.title}
                  className="w-16 md:w-20 lg:w-24 object-contain mx-auto lg:mx-0 transition-transform duration-300 group-hover:scale-105 flex-shrink-0"
                />
                <div className="text-center lg:text-left flex-1">
                  <h2 className="text-xl md:text-2xl font-bold text-zinc-100">{card.title}</h2>
                  <p className="mt-3 text-zinc-400 font-medium leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;