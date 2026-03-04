"use client";

import { motion } from "framer-motion";
import { Section } from "./Section";
import { Marquee } from "@/components/shared/Marquee";
import type { FeaturedMember } from "@/lib/supabase/types";

interface DisplayMember {
  readonly name: string;
  readonly role: string;
}

const FALLBACK_MEMBERS: readonly DisplayMember[] = [
  { name: "Teona Toderel", role: "Artist" },
  { name: "Erin J Coholan", role: "Artist" },
  { name: "Baimba Kamara", role: "Curator" },
  { name: "Alberto Balocca", role: "Artist" },
  { name: "Thomas Oosterhof", role: "Curator" },
  { name: "Isabela Galeano", role: "Curator" },
  { name: "Danny Van der Elst", role: "Artist" },
  { name: "Sophie Wratzfeld", role: "Curator" },
  { name: "Farouk Alao", role: "Artist" },
  { name: "Keita Melle", role: "Artist" },
];

function MemberChip({ name, role }: { name: string; role: string }) {
  return (
    <div className="flex items-center gap-3 flex-shrink-0">
      <div className="w-10 h-10 bg-neutral-300 rounded-full flex-shrink-0" />
      <div>
        <p className="text-sm font-medium whitespace-nowrap">{name}</p>
        <p className="text-xs opacity-60">{role}</p>
      </div>
    </div>
  );
}

interface ManifestoSectionProps {
  readonly members?: FeaturedMember[];
}

export function ManifestoSection({ members = [] }: ManifestoSectionProps) {
  const data: readonly DisplayMember[] =
    members.length > 0
      ? members.map((m) => ({ name: m.name, role: m.role }))
      : FALLBACK_MEMBERS;

  return (
    <Section theme="blue" className="pb-0">
      <motion.div
        className="mb-16"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p className="text-sm mb-2">Curators &amp; Artists</p>
        <p className="text-sm mb-8">About Us</p>
        <h2 className="font-display text-section-heading">art world</h2>
      </motion.div>

      <motion.p
        className="text-body-lg max-w-2xl mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        The Art World wasn&rsquo;t made for us &mdash; we&rsquo;re{" "}
        <span className="underline decoration-2 underline-offset-4">building our own.</span>{" "}
        No hierarchies. No algorithms. Just curators and artists connecting and
        growing together.
      </motion.p>

      <div className="space-y-4 -mx-4 md:-mx-8">
        <Marquee speed={40} direction="left">
          {data.map((m) => (
            <MemberChip key={m.name} {...m} />
          ))}
        </Marquee>
        <Marquee speed={35} direction="right">
          {data.map((m) => (
            <MemberChip key={m.name} {...m} />
          ))}
        </Marquee>
      </div>
    </Section>
  );
}
