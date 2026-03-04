"use client";

import { motion } from "framer-motion";
import { Section } from "./Section";

export function NexusCardDetailsSection() {
  return (
    <Section theme="pink">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 min-h-[60vh] items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-body-lg">
            Your <span className="underline decoration-2 underline-offset-4">Digital Portfolio</span>{" "}
            Evolved. A new standard for professional art presentation and discoverability.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-body-lg">
            Comprehensive, shareable snapshot of your{" "}
            <span className="underline decoration-2 underline-offset-4">creative Identity.</span>{" "}
            No more &ldquo;find me on Insta&rdquo;. Add it your to your Wallet app and
            share with one click. Let your Nexus Card do the talking while you
            focus on creating.
          </p>
        </motion.div>
      </div>
    </Section>
  );
}
