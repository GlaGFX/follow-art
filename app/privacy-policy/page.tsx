import { Metadata } from "next";
import { Section } from "@/components/landing/Section";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy | FOLLOW.ART",
  description: "Privacy Policy for FOLLOW.ART — how we handle and protect your data.",
};

export default function PrivacyPolicyPage() {
  return (
    <Section theme="white">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">
          Privacy Policy
        </h1>
        <div className="font-body text-neutral-600 space-y-4 text-sm leading-relaxed">
          <p>
            {SITE.company} (&quot;{SITE.name}&quot;, &quot;we&quot;, &quot;us&quot;, or
            &quot;our&quot;) is committed to protecting your privacy. This Privacy Policy
            explains how we collect, use, and safeguard your personal data when you use
            our platform.
          </p>
          <p>
            We collect only the information necessary to provide our services: your name,
            email address, professional details you choose to share on your Nexus Card,
            and usage data to improve our platform.
          </p>
          <p>
            Your privacy matters. We do not sell your personal data to third parties.
            We do not use algorithms to rank or promote users. You control what information
            you share on your profile and can update or delete it at any time.
          </p>
          <p>
            Data is stored securely and processed in accordance with applicable data
            protection regulations, including the General Data Protection Regulation (GDPR).
          </p>
          <p>
            For questions about your data or this policy, contact us at{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="underline underline-offset-2 hover:text-black transition-colors"
            >
              {SITE.email}
            </a>
            .
          </p>
        </div>
      </div>
    </Section>
  );
}
