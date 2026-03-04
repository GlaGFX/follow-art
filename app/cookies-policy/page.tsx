import { Metadata } from "next";
import { Section } from "@/components/landing/Section";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Cookie Policy | FOLLOW.ART",
  description: "Cookie Policy for FOLLOW.ART — how we use cookies on our platform.",
};

export default function CookiesPolicyPage() {
  return (
    <Section theme="white">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">
          Cookie Policy
        </h1>
        <div className="font-body text-neutral-600 space-y-4 text-sm leading-relaxed">
          <p>
            {SITE.company} (&quot;{SITE.name}&quot;) uses cookies and similar
            technologies to ensure our platform functions correctly and to improve
            your experience.
          </p>
          <p>
            Cookies are small text files stored on your device when you visit our
            website. We use essential cookies required for the platform to operate,
            as well as analytics cookies to understand how visitors interact with our
            site.
          </p>
          <p>
            We do not use cookies for advertising or to track you across other
            websites. You can manage your cookie preferences through your browser
            settings at any time.
          </p>
          <p>
            For questions about our use of cookies, contact us at{" "}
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
