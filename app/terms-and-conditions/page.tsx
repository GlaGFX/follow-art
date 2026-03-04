import { Metadata } from "next";
import { Section } from "@/components/landing/Section";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms & Conditions | FOLLOW.ART",
  description: "Terms and Conditions for FOLLOW.ART — the digital platform for curators and artists.",
};

export default function TermsAndConditionsPage() {
  return (
    <Section theme="white">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">
          Terms &amp; Conditions
        </h1>
        <div className="font-body text-neutral-600 space-y-4 text-sm leading-relaxed">
          <p>
            These Terms and Conditions govern your use of the {SITE.name} platform
            and the services provided by {SITE.company}, registered in Latvia at{" "}
            {SITE.address}, registration number {SITE.regNo}, VAT number {SITE.vatNo}.
          </p>
          <p>
            By accessing or using {SITE.name}, you agree to be bound by these Terms.
            If you do not agree with any part of these Terms, you may not use our services.
          </p>
          <p>
            {SITE.name} provides a digital platform for curators and artists to
            create professional profiles, connect with peers, and showcase their work.
            All users must be at least 18 years of age to create an account.
          </p>
          <p>
            We reserve the right to modify these Terms at any time. Continued use of
            the platform after changes constitutes acceptance of the updated Terms.
          </p>
          <p>
            For questions about these Terms, contact us at{" "}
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
