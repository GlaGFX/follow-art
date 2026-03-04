"use client";

import { motion } from "framer-motion";
import type { TeamMember as SupabaseTeamMember } from "@/lib/supabase/types";

interface DisplayTeamMember {
  readonly name: string;
  readonly role: string;
  readonly email: string | null;
}

const FALLBACK_TEAM_MEMBERS: readonly DisplayTeamMember[] = [
  {
    name: "Veronika Gorbacova",
    role: "Head of Curatorial Collaboration",
    email: "veronika@follow.art",
  },
  {
    name: "Evelina Gorbacova",
    role: "Head of Digital Development",
    email: "evelina@follow.art",
  },
  {
    name: "Maria Zaccarian",
    role: "Head of Communications Department",
    email: "maria@follow.art",
  },
  {
    name: "Diana Novicka",
    role: "Managing Director",
    email: "diana@follow.art",
  },
  {
    name: "Bruno Mellis",
    role: "CEO",
    email: null,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

function TeamMemberCard({
  member,
  index,
}: {
  readonly member: DisplayTeamMember;
  readonly index: number;
}) {
  return (
    <motion.div
      className="flex flex-col items-center text-center"
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={cardVariants}
    >
      <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-neutral-200 mb-4 flex-shrink-0" />
      <h4 className="font-display text-lg mb-1">{member.name}</h4>
      <p className="text-sm text-neutral-600 mb-1">{member.role}</p>
      {member.email !== null && (
        <a
          href={`mailto:${member.email}`}
          className="text-sm text-brand-orange hover:underline"
        >
          {member.email}
        </a>
      )}
    </motion.div>
  );
}

interface TeamSectionProps {
  readonly teamMembers?: SupabaseTeamMember[];
}

export function TeamSection({ teamMembers = [] }: TeamSectionProps) {
  const data: readonly DisplayTeamMember[] =
    teamMembers.length > 0
      ? teamMembers.map((m) => ({ name: m.name, role: m.role, email: m.email }))
      : FALLBACK_TEAM_MEMBERS;

  return (
    <div className="max-w-5xl mx-auto py-16 md:py-24 px-4 md:px-8">
      <motion.h2
        className="font-display text-section-heading text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        Our Team
      </motion.h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-10">
        {data.map((member, index) => (
          <TeamMemberCard key={member.name} member={member} index={index} />
        ))}
      </div>
    </div>
  );
}
