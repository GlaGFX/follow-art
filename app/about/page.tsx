import type { Metadata } from "next";
import { Section } from "@/components/landing/Section";
import { PhilosophySections } from "@/components/about/PhilosophySections";
import { TeamSection } from "@/components/about/TeamSection";
import { TimelineSection } from "@/components/about/TimelineSection";
import { getTeamMembers } from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: "About | FOLLOW.ART",
  description:
    "Learn about FOLLOW.ART — the first and only network made for curators and artists. Discover our story, team, and roadmap.",
};

export default async function AboutPage() {
  const teamMembers = await getTeamMembers();

  return (
    <>
      {/* Hero */}
      <Section
        theme="orange"
        className="flex items-center justify-center text-center"
      >
        <h1 className="font-display text-section-heading md:text-mega">
          Our Story
        </h1>
      </Section>

      {/* Philosophy */}
      <Section theme="white" className="min-h-0">
        <PhilosophySections />
      </Section>

      {/* Team */}
      <Section theme="white" className="min-h-0 bg-neutral-50">
        <TeamSection teamMembers={teamMembers} />
      </Section>

      {/* Timeline / Roadmap */}
      <Section theme="white" className="min-h-0">
        <TimelineSection />
      </Section>
    </>
  );
}
