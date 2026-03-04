import { Metadata } from "next";
import { Section } from "@/components/landing/Section";

export const metadata: Metadata = {
  title: "Join | FOLLOW.ART",
  description: "Join FOLLOW.ART — the digital platform for curators and artists.",
};

export default function SignUpPage() {
  return (
    <Section theme="white">
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center justify-center min-h-[60vh]">
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">
          Join FOLLOW.ART
        </h1>
        <p className="font-body text-lg text-neutral-600">Coming soon</p>
      </div>
    </Section>
  );
}
