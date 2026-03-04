"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Section } from "./Section";

const FEATURES = [
  {
    num: "1",
    title: "Professional\npresentation",
    description: "Share your creative identity via the Nexus Card",
  },
  {
    num: "2",
    title: "Visibility",
    description: "Get discovered easily and without algorithms",
  },
  {
    num: "3",
    title: "Connection",
    description: "Build a network for collaborations with fellow creatives in the Connectory",
  },
  {
    num: "4",
    title: "Knowledge\nexchange",
    description: "Give and get – support, skills, guidance, and good vibes",
  },
];

function FeatureCard({ num, title, description }: typeof FEATURES[number]) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      className="relative aspect-square cursor-pointer perspective-1000"
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="relative w-full h-full"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front */}
        <div className="absolute inset-0 bg-black text-white p-6 flex flex-col justify-between backface-hidden rounded-lg">
          <span className="text-sm opacity-60">{num}</span>
          <p className="font-body text-lg whitespace-pre-line">{title}</p>
        </div>
        {/* Back */}
        <div
          className="absolute inset-0 bg-black text-white p-6 flex flex-col justify-center backface-hidden rounded-lg"
          style={{ transform: "rotateY(180deg)" }}
        >
          <span className="text-sm opacity-60 mb-2">{num}</span>
          <p className="font-body text-base">{description}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function FeaturesSection() {
  return (
    <Section theme="blue">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start min-h-[80vh]">
        <div>
          <h2 className="font-display text-section-heading mb-8">
            FOLLOW. ART
          </h2>
          <p className="text-body-lg max-w-md">
            FOLLOW.ART is the{" "}
            <span className="underline decoration-2 underline-offset-4">first</span>{" "}
            and only{" "}
            <span className="underline decoration-2 underline-offset-4">network</span>{" "}
            made for curators and artists, combining tools for professional
            presentation, visibility, connection and knowledge sharing.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.num} {...feature} />
          ))}
        </div>
      </div>
    </Section>
  );
}
