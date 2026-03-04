"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Section } from "@/components/landing/Section";
import { Toggle } from "@/components/ui/Toggle";

const FREE_FEATURES = [
  "Profile & Bio",
  "Links & CV",
  "Portfolio",
] as const;

const PRO_FEATURES = [
  "All Free features",
  "Support My Practice",
  "Connectory Access",
  "Community Board",
  "Card Statistics",
  "Book Studio Visit & Meeting",
] as const;

const PRICING = {
  annual: { monthly: "3.99", yearly: "47.88" },
  monthly: { monthly: "4.99", yearly: "59.88" },
} as const;

const COMPARISONS = [
  "one coffee",
  "a slice of pizza",
  "a taxi ride",
  "a glass of wine",
] as const;

function CheckIcon() {
  return (
    <svg
      className="w-5 h-5 text-brand-green flex-shrink-0 mt-0.5"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

// TODO: Future Supabase integration — getPricingTiers() and getActivePromos()
// are available in @/lib/supabase/queries. This page is a client component with
// complex interactive state; convert to server wrapper + client content when
// Supabase pricing data is ready.
export default function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState(0);
  const [comparisonIndex, setComparisonIndex] = useState(0);

  const rotateComparison = useCallback(() => {
    setComparisonIndex((prev) => (prev + 1) % COMPARISONS.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(rotateComparison, 3000);
    return () => clearInterval(interval);
  }, [rotateComparison]);

  const prices = billingPeriod === 0 ? PRICING.annual : PRICING.monthly;

  return (
    <>
      {/* Pricing Tiers */}
      <Section theme="white" className="flex flex-col items-center justify-center">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="font-display text-section-heading mb-4">PRICING</h1>
          <p className="text-body-lg opacity-70 max-w-xl mx-auto">
            Choose the plan that fits your creative journey
          </p>
        </motion.div>

        {/* Toggle */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Toggle
            options={["Annual", "Monthly"]}
            value={billingPeriod}
            onChange={setBillingPeriod}
          />
        </motion.div>

        {/* Tier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto w-full">
          {/* Free Tier */}
          <motion.div
            className="border border-neutral-200 rounded-2xl p-8 flex flex-col"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-display text-2xl mb-2">FREE NEXUS CARD</h3>
            <div className="mb-6">
              <span className="font-display text-4xl">Free</span>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
              {FREE_FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-body-lg">
                  <CheckIcon />
                  {feature}
                </li>
              ))}
            </ul>
            <Link
              href="/signup"
              className="inline-flex items-center justify-center bg-white text-black border border-black px-6 py-3 text-base font-body hover:bg-neutral-100 transition-colors w-full"
            >
              Get Started
            </Link>
          </motion.div>

          {/* Pro Tier */}
          <motion.div
            className="border-2 border-black rounded-2xl p-8 flex flex-col relative bg-neutral-50"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute -top-4 left-8 bg-brand-orange text-white px-4 py-1 rounded-full text-sm font-body">
              Popular
            </div>
            <h3 className="font-display text-2xl mb-2 flex items-center gap-2">
              UPGRADED NEXUS CARD
              <span className="text-2xl" role="img" aria-label="star">
                &#11088;
              </span>
            </h3>
            <div className="mb-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={billingPeriod}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="font-display text-4xl">GBP {prices.monthly}</span>
                  <span className="text-neutral-500">/mo</span>
                  <p className="text-sm text-neutral-500 mt-1">
                    GBP {prices.yearly}/year
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
              {PRO_FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-body-lg">
                  <CheckIcon />
                  {feature}
                </li>
              ))}
            </ul>
            <Link
              href="/signup"
              className="inline-flex items-center justify-center bg-black text-white px-6 py-3 text-base font-body hover:bg-neutral-800 transition-colors w-full"
            >
              Upgrade Now
            </Link>
          </motion.div>
        </div>
      </Section>

      {/* Rotating Comparison */}
      <Section theme="pink" className="flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto"
        >
          <p className="text-body-lg mb-4">
            Get your Nexus Card for just{" "}
            <span className="font-display">GBP 3.99/mo</span>.
          </p>
          <p className="font-accent text-3xl md:text-5xl">
            That&rsquo;s less than{" "}
            <AnimatePresence mode="wait">
              <motion.span
                key={comparisonIndex}
                className="inline-block underline decoration-2 underline-offset-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {COMPARISONS[comparisonIndex]}
              </motion.span>
            </AnimatePresence>
          </p>
        </motion.div>
      </Section>

      {/* Promo Section */}
      <Section theme="black" className="flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <p className="font-display text-sm tracking-widest text-brand-orange mb-4">
            PROMO
          </p>
          <h2 className="font-display text-3xl md:text-5xl mb-6">
            Boost your experience with our latest promos and rewards.
          </h2>

          <motion.div
            className="bg-white/10 border border-white/20 rounded-2xl p-8 text-left"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="font-display text-xl md:text-2xl mb-4 text-brand-orange">
              20% Off Nexus Card Pro
            </p>
            <p className="text-body-lg opacity-80">
              Use promo code{" "}
              <span className="font-display bg-white/10 px-3 py-1 rounded">
                SPRING
              </span>{" "}
              for a monthly subscription and get 20% off your first month of
              Nexus Card Pro. Valid until 30 April 2026.
            </p>
          </motion.div>
        </motion.div>
      </Section>
    </>
  );
}
