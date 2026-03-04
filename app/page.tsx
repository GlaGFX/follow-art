import { HeroSection } from "@/components/landing/HeroSection";
import { YourNexusSection } from "@/components/landing/YourNexusSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { NexusCardHeroSection } from "@/components/landing/NexusCardHeroSection";
import { NexusCardDetailsSection } from "@/components/landing/NexusCardDetailsSection";
import { ConnectoryHeroSection } from "@/components/landing/ConnectoryHeroSection";
import { ConnectoryDetailsSection } from "@/components/landing/ConnectoryDetailsSection";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { ManifestoSection } from "@/components/landing/ManifestoSection";
import { JoinUsSection } from "@/components/landing/JoinUsSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <YourNexusSection />
      <FeaturesSection />
      <NexusCardHeroSection />
      <NexusCardDetailsSection />
      <ConnectoryHeroSection />
      <ConnectoryDetailsSection />
      <TestimonialsSection />
      <ManifestoSection />
      <JoinUsSection />
    </>
  );
}
