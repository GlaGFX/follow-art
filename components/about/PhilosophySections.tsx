"use client";

import { motion } from "framer-motion";

const PARAGRAPHS = [
  {
    title: "Art Without Borders",
    body: "For over a decade behind the scenes of the art industry, building 500+ art fairs and working with thousands of artists, we\u2019ve taken in countless stories. Along the way, one thing became clear: the art world isn\u2019t isolated anymore. It\u2019s part of something bigger \u2014 a world where disciplines overlap, and creativity knows no boundaries.",
    emphasized: false,
  },
  {
    title: "Rethinking Structures",
    body: "Yet, traditional structures still hold creatives back. Networking and social media promise connection, but in the era of algorithms and AI chances to be truly seen remain rare. With so much talent and limited demand, the endless race to success can feel unrewarding and exhausting. That\u2019s where FOLLOW.ART comes in \u2014 to empower a quiet but unstoppable evolution of how the art world operates.",
    emphasized: false,
  },
  {
    title: "Forces of Creativity",
    body: "Curators and artists are the revolutionary forces of this era. Artists spark ideas, and curators amplify their visions, shape the narrative and engage audiences. Despite their vital role, curators are often overlooked \u2014 lacking the legitimized professional space they deserve. Meanwhile, many artists are navigating an increasingly complex landscape, struggling to find the necessary support to grow their practice and reach.",
    emphasized: false,
  },
  {
    title: null,
    body: "We created FOLLOW.ART NEXUS as the way forward \u2014 a free and open new-generation network for curators and artists, where visibility, discovery and connection unite.",
    emphasized: true,
  },
  {
    title: "Sustainable Future",
    body: "NEXUS is more than a platform; it\u2019s a new infrastructure. Free and open, without algorithms, gatekeeping, or competition. This is a transformative space where boundaries fade and collaboration becomes the root of creative progress. By prioritizing user feedback, we\u2019re creating the digital tools and space to define a more sustainable future for art industry.",
    emphasized: false,
  },
  {
    title: "Your Moment",
    body: "Curators and artists: this is your moment! You are the leading voices and visionaries shaping a better world. We\u2019re here to support you \u2014 because when you grow and thrive, humanity moves forward. It is time to make the \u2018art world\u2019 work for you.",
    emphasized: false,
  },
] as const;

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7 },
};

export function PhilosophySections() {
  return (
    <div className="max-w-3xl mx-auto py-16 md:py-24 px-4 md:px-8">
      {PARAGRAPHS.map((paragraph, index) => (
        <div key={index}>
          <motion.div {...fadeIn} className="py-10 md:py-14">
            {paragraph.title !== null && (
              <h3 className="font-display text-2xl md:text-3xl mb-6">
                {paragraph.title}
              </h3>
            )}
            <p
              className={`text-body-lg leading-relaxed ${
                paragraph.emphasized
                  ? "italic font-medium text-brand-orange"
                  : "text-neutral-700"
              }`}
            >
              {paragraph.body}
            </p>
          </motion.div>
          {index < PARAGRAPHS.length - 1 && (
            <hr className="border-neutral-200" />
          )}
        </div>
      ))}
    </div>
  );
}
