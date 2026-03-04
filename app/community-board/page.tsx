import { Metadata } from "next";
import { Section } from "@/components/landing/Section";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Community Board | FOLLOW.ART",
  description: "Join FOLLOW.ART to access the Community Board and connect with curators and artists worldwide.",
};

export default function CommunityBoardPage() {
  return (
    <Section theme="green">
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center justify-center min-h-[60vh]">
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">
          Join to access the Community Board
        </h1>
        <p className="font-body text-lg mb-8 opacity-80">
          A space for curators and artists to share opportunities, ideas, and inspiration.
        </p>
        <Button href="/signup" size="lg">
          Join FOLLOW.ART
        </Button>
      </div>
    </Section>
  );
}
