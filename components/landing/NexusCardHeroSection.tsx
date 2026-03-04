"use client";

import { motion } from "framer-motion";
import { Section } from "./Section";

export function NexusCardHeroSection() {
  return (
    <Section theme="pink" className="flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p className="font-accent text-4xl md:text-6xl mb-2">The</p>
        <h2 className="font-display text-section-heading">
          NEXUS CARD
        </h2>
      </motion.div>

      <motion.div
        className="relative mt-8 flex justify-center gap-8"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className="w-48 md:w-64 h-80 md:h-[28rem] bg-black rounded-2xl shadow-2xl transform -rotate-6 flex flex-col items-center justify-center text-white p-6">
          <div className="w-16 h-16 bg-brand-orange rounded-full mb-4" />
          <p className="font-display text-sm">Thomas Oosterhof</p>
          <p className="text-xs opacity-60 mt-1">Curator</p>
          <p className="text-xs opacity-60">Netherlands, Amsterdam</p>
        </div>
        <div className="w-48 md:w-64 h-80 md:h-[28rem] bg-black rounded-2xl shadow-2xl transform rotate-3 flex flex-col items-center justify-center text-white p-6">
          <div className="w-16 h-16 bg-brand-pink rounded-full mb-4" />
          <p className="font-display text-sm">Erin J Coholan</p>
          <p className="text-xs opacity-60 mt-1">Artist</p>
          <p className="text-xs opacity-60">Canada, Toronto</p>
        </div>
      </motion.div>
    </Section>
  );
}
