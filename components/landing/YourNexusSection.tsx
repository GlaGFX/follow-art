"use client";

import { motion } from "framer-motion";
import { Section } from "./Section";
import { VimeoEmbed } from "@/components/shared/VimeoEmbed";
import { TextUnderlineAnimation } from "@/components/shared/TextUnderlineAnimation";

export function YourNexusSection() {
  return (
    <Section theme="green">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center min-h-[80vh]">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <VimeoEmbed videoId="placeholder" title="How FOLLOW.ART works?" />
          <p className="mt-4 text-sm">
            How<br />
            <span className="font-display">FOLLOW. ART</span><br />
            works?
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="font-display text-section-heading mb-8">
            Your Nexus
          </h2>
          <hr className="border-black/20 mb-8" />
          <p className="text-body-lg">
            Join Nexus of Curators &amp; Artists, built on{" "}
            <TextUnderlineAnimation>collaboration.</TextUnderlineAnimation>
            <br />
            No gatekeeping and competition.
          </p>
        </motion.div>
      </div>
    </Section>
  );
}
