"use client";

import { motion } from "framer-motion";
import { Section } from "./Section";
import { TextUnderlineAnimation } from "@/components/shared/TextUnderlineAnimation";

export function ConnectoryDetailsSection() {
  return (
    <Section theme="green">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 min-h-[60vh] items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-body-lg">
            A <TextUnderlineAnimation>dynamic directory</TextUnderlineAnimation> to
            find who you need and get found by those who matter.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-body-lg">
            Think of it as the Yellow Pages for curators and artists. No algorithms,
            no paywalls, no limits. It&rsquo;s an{" "}
            <TextUnderlineAnimation>open space</TextUnderlineAnimation> for organic,
            community-driven networking.
          </p>
        </motion.div>
      </div>
    </Section>
  );
}
