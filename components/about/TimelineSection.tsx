"use client";

import { motion } from "framer-motion";

interface Phase {
  readonly step: number;
  readonly title: string;
  readonly isCurrent: boolean;
}

const PHASES: readonly Phase[] = [
  { step: 1, title: "Building the Network", isCurrent: true },
  { step: 2, title: "Releasing the NEXUS Card", isCurrent: false },
  { step: 3, title: "Releasing the Connectory", isCurrent: false },
  { step: 4, title: "Amplifying Features", isCurrent: false },
] as const;

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7 },
};

function StepIndicator({
  phase,
  isLast,
}: {
  readonly phase: Phase;
  readonly isLast: boolean;
}) {
  return (
    <motion.div className="flex items-start gap-4" {...fadeIn}>
      <div className="flex flex-col items-center flex-shrink-0">
        <div
          className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-sm font-display ${
            phase.isCurrent
              ? "bg-brand-orange text-white"
              : "bg-neutral-200 text-neutral-500"
          }`}
        >
          {phase.step}
        </div>
        {!isLast && (
          <div
            className={`w-0.5 h-12 md:h-16 ${
              phase.isCurrent ? "bg-brand-orange" : "bg-neutral-200"
            }`}
          />
        )}
      </div>
      <div className="pt-2">
        <p
          className={`text-lg md:text-xl font-medium ${
            phase.isCurrent ? "text-black" : "text-neutral-400"
          }`}
        >
          {phase.title}
        </p>
        {phase.isCurrent && (
          <span className="inline-block mt-1 text-xs font-medium uppercase tracking-wider text-brand-orange">
            Current Phase
          </span>
        )}
      </div>
    </motion.div>
  );
}

export function TimelineSection() {
  return (
    <div className="max-w-3xl mx-auto py-16 md:py-24 px-4 md:px-8">
      <motion.div className="mb-12" {...fadeIn}>
        <h2 className="font-display text-section-heading mb-4">Roadmap</h2>
        <p className="text-sm text-neutral-500 uppercase tracking-wider font-medium">
          Step 1 of 4
        </p>
      </motion.div>

      <div className="space-y-0">
        {PHASES.map((phase, index) => (
          <StepIndicator
            key={phase.step}
            phase={phase}
            isLast={index === PHASES.length - 1}
          />
        ))}
      </div>
    </div>
  );
}
