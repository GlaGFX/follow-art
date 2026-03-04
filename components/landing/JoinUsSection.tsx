"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Section } from "./Section";
import { TextUnderlineAnimation } from "@/components/shared/TextUnderlineAnimation";

export function JoinUsSection() {
  return (
    <Section theme="orange" className="flex flex-col justify-center">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center min-h-[80vh]">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-display text-section-heading">
            JOIN
          </h2>
          <p className="font-accent text-6xl md:text-8xl -mt-4">Us</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-body-lg mb-8">
            Ready to take control of your creative journey?{" "}
            <TextUnderlineAnimation>Join now</TextUnderlineAnimation> and
            let&rsquo;s shape the future of the art world together!
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 text-lg font-body hover:bg-neutral-800 transition-colors"
          >
            Join
          </Link>
        </motion.div>
      </div>
    </Section>
  );
}
