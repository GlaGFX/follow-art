"use client";

import { motion } from "framer-motion";
import { Section } from "./Section";

export function ConnectoryHeroSection() {
  return (
    <Section theme="green" className="flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p className="font-accent text-4xl md:text-6xl mb-2">The</p>
        <h2 className="font-display text-section-heading">CONNECTORY</h2>
      </motion.div>

      <motion.div
        className="mt-12 bg-white rounded-lg shadow-2xl overflow-hidden max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className="p-6">
          <div className="flex gap-4 mb-4">
            <span className="text-xs px-3 py-1 bg-black text-white rounded">Curators</span>
            <span className="text-xs px-3 py-1 bg-neutral-200 rounded">Artists</span>
          </div>
          <h3 className="font-display text-2xl mb-2">The Connectory</h3>
          <p className="text-sm text-neutral-500 mb-6">136 users</p>
          <div className="grid grid-cols-2 gap-4">
            {["Teona Toderel", "Erin J Coholan", "Danny Van der Elst", "Baimba Kamara"].map((name) => (
              <div key={name} className="bg-neutral-50 rounded-lg p-4">
                <div className="w-full aspect-square bg-neutral-200 rounded mb-3" />
                <p className="font-body text-sm font-medium">{name}</p>
                <p className="text-xs text-neutral-500">Artist</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
