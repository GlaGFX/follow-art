"use client";

import dynamic from "next/dynamic";
import { Section } from "./Section";

const CardScene = dynamic(
  () => import("@/components/three/CardScene").then((mod) => ({ default: mod.CardScene })),
  { ssr: false }
);

export function HeroSection() {
  return (
    <Section theme="orange" className="relative flex flex-col justify-between pt-24 md:pt-32">
      <h1 className="font-display text-mega text-black/10 select-none pointer-events-none leading-none">
        FOLLOWART
      </h1>

      <CardScene />

      <div className="relative z-20 mt-auto pb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <p className="text-body-lg max-w-xs">
            <span className="font-display text-lg">Nexus of</span>
            <br />
            <span className="font-display text-lg">Curators and </span>
            <span className="font-display text-lg text-white">Artists</span>
          </p>
        </div>
      </div>
    </Section>
  );
}
