"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Section } from "@/components/landing/Section";
import { Toggle } from "@/components/ui/Toggle";

const YOUR_CARD_FEATURES = [
  "Create in one minute, update whenever",
  "Add it to your Wallet app for all your networking needs",
  "Collaborate with your peers in the Connectory",
  "Let your Nexus Card do the talking while you focus on creating",
] as const;

const STEPS = [
  { number: 1, label: "Sign up" },
  { number: 2, label: "Customise" },
  { number: 3, label: "Share" },
] as const;

const CURATOR_FEATURES = [
  { keyword: "Share", text: "your curatorial identity instantly with a single link" },
  { keyword: "Link", text: "all your projects, exhibitions, and publications in one place" },
  { keyword: "Update", text: "your card on the go \u2014 always current, always professional" },
  { keyword: "Grow", text: "your network with fellow curators and artists worldwide" },
  { keyword: "Empower", text: "your practice with tools built for curators" },
] as const;

const ARTIST_FEATURES = [
  { keyword: "Share", text: "your artistic portfolio with galleries, curators, and collectors" },
  { keyword: "Link", text: "your works, exhibitions, residencies, and press in one hub" },
  { keyword: "Update", text: "your card anytime \u2014 new work, new shows, always fresh" },
  { keyword: "Grow", text: "your visibility and connect with curators globally" },
  { keyword: "Empower", text: "your creative journey with tools designed for artists" },
] as const;

const fadeVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
} as const;

export default function NexusCardPage() {
  const [activeView, setActiveView] = useState(0);

  const features = activeView === 0 ? CURATOR_FEATURES : ARTIST_FEATURES;
  const headline =
    activeView === 0
      ? "Your curator business card \u2014 always at hand!"
      : "Your artist portfolio card \u2014 always at hand!";

  return (
    <>
      {/* Hero */}
      <Section theme="pink" className="flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-display text-section-heading max-w-4xl mx-auto mb-6">
            All-in-one digital identity for Curators &amp; Artists
          </h1>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 text-lg font-body hover:bg-neutral-800 transition-colors"
          >
            Join
          </Link>
        </motion.div>
      </Section>

      {/* Your Card Section */}
      <Section theme="white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center min-h-[70vh]">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-display text-4xl md:text-6xl mb-8">YOUR CARD</h2>
            <ul className="space-y-4">
              {YOUR_CARD_FEATURES.map((feature) => (
                <motion.li
                  key={feature}
                  className="flex items-start gap-3 text-body-lg"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="mt-1.5 w-2 h-2 bg-brand-pink rounded-full flex-shrink-0" />
                  {feature}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="flex items-center justify-center gap-8 md:gap-12"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {STEPS.map((step, i) => (
              <motion.div
                key={step.number}
                className="flex flex-col items-center gap-3"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-brand-pink flex items-center justify-center">
                  <span className="font-display text-xl md:text-2xl text-white">
                    {step.number}
                  </span>
                </div>
                <p className="text-sm font-body text-neutral-600">{step.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* Toggle Section: Curators / Artists */}
      <Section theme="black">
        <div className="flex flex-col items-center text-center min-h-[80vh] justify-center">
          <motion.h2
            className="font-display text-3xl md:text-5xl mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Why it&rsquo;s great for...
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-12"
          >
            <Toggle
              options={["Curators", "Artists"]}
              value={activeView}
              onChange={setActiveView}
            />
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              variants={fadeVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.4 }}
              className="max-w-2xl mx-auto"
            >
              <p className="font-accent text-2xl md:text-4xl mb-8">
                {headline}
              </p>
              <ul className="space-y-4 text-left">
                {features.map((feature) => (
                  <li
                    key={feature.keyword}
                    className="flex items-start gap-3 text-body-lg"
                  >
                    <span className="font-display text-brand-pink flex-shrink-0">
                      {feature.keyword}
                    </span>
                    <span className="opacity-80">{feature.text}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </Section>

      {/* Join Us CTA */}
      <Section theme="orange" className="flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="font-display text-3xl md:text-5xl mb-6">
            Ready to take control of your creative journey?
          </h2>
          <p className="text-body-lg mb-8 opacity-80">
            Join now and let your Nexus Card speak for you while you focus on what matters most &mdash; creating.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 text-lg font-body hover:bg-neutral-800 transition-colors"
          >
            Join
          </Link>
        </motion.div>
      </Section>
    </>
  );
}
