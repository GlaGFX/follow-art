import { Metadata } from "next";
import { Section } from "@/components/landing/Section";

export const metadata: Metadata = {
  title: "Sign In | FOLLOW.ART",
  description: "Sign in to your FOLLOW.ART account.",
};

export default function SignInPage() {
  return (
    <Section theme="white">
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center justify-center min-h-[60vh]">
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">
          Sign In
        </h1>
        <p className="font-body text-lg text-neutral-600">Coming soon</p>
      </div>
    </Section>
  );
}
