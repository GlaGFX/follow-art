"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "./Section";

const TESTIMONIALS = [
  {
    name: "Teona Toderel",
    role: "Visual Artist",
    country: "Romania",
    flag: "\ud83c\uddf7\ud83c\uddf4",
    quote: "I believe FOLLOW.ART is a bold initiative. A very needed one. I resonate with the idea that you must create a path that can be walked by many not only by few. I believe the idea that there is an art market and an art world that sometimes are two worlds apart. I follow the idea to create a path between them to dissipate the separation.",
  },
  {
    name: "Thomas Oosterhof",
    role: "Curator",
    country: "Netherlands",
    flag: "\ud83c\uddf3\ud83c\uddf1",
    quote: "I find this project really useful, especially for curators and artists who are looking to grow their professional network and collaborate with others in the contemporary art space.",
  },
];

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);

  return (
    <Section theme="blue" className="flex flex-col justify-center">
      <h2 className="font-display text-section-heading opacity-10 absolute top-8 left-4 select-none pointer-events-none">
        TESTIMONIALS
      </h2>

      <div className="relative z-10 max-w-2xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="bg-white text-black p-8 md:p-12 rounded-lg shadow-xl"
          >
            <blockquote className="text-body-lg mb-8 leading-relaxed">
              {TESTIMONIALS[current].quote}
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-neutral-200 rounded-full" />
              <div>
                <p className="font-body font-medium">{TESTIMONIALS[current].name}</p>
                <p className="text-sm text-neutral-500">{TESTIMONIALS[current].role}</p>
                <p className="text-sm text-neutral-500">{TESTIMONIALS[current].country}</p>
              </div>
              <span className="text-2xl ml-auto">{TESTIMONIALS[current].flag}</span>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-end mt-6 gap-4">
          <span className="text-sm opacity-60">
            {current + 1} / {TESTIMONIALS.length}
          </span>
          <button onClick={next} className="text-sm hover:underline">
            Next &rarr;
          </button>
        </div>
      </div>
    </Section>
  );
}
