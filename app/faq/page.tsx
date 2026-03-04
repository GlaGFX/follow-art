import { Metadata } from "next";
import { Section } from "@/components/landing/Section";
import { AccordionItem } from "@/components/ui/Accordion";

export const metadata: Metadata = {
  title: "FAQ | FOLLOW.ART",
  description: "Frequently asked questions about FOLLOW.ART — the digital platform for curators and artists.",
};

const forArtists = {
  "Getting Started": [
    {
      question: "How do I get started on FOLLOW.ART?",
      answer: "Just head to follow.art/signup. It takes a minute to sign up and a few more to set up your Nexus Card.",
    },
    {
      question: "What types of artists can join?",
      answer: "All artists are welcome \u2014 painters, sculptors, digital creators, performers, and everything in between. Any medium. Any stage of your career.",
    },
    {
      question: "Do I need to be 18 to join FOLLOW.ART?",
      answer: "Yes. You must be 18 or older to create an account.",
    },
  ],
  "Nexus Card": [
    {
      question: "What is Nexus Card, and why should I use it?",
      answer: "Your Nexus Card is your creative identity in one place. Think business card meets portfolio, which is easy to update and share via link, QR code, or your phone wallet. No more juggling multiple profiles or PDFs.",
    },
    {
      question: "What info can I include in my Nexus Card?",
      answer: "Everything you need for a professional presence: your name, focus, experience, portfolio, links to socials and marketplaces, and optional extras for smooth communication.",
    },
    {
      question: "Can I sell my art through a Nexus Card?",
      answer: "Not directly. But you can show prices and link to your shop or marketplace so buyers can easily find and purchase your work.",
    },
  ],
  "Connectory": [
    {
      question: "How will Connectory help me connect?",
      answer: "It\u2019s your networking hub. Find curators and artists that match your vision using filters like location, medium, experience and more, without endless scrolling and algorithms.",
    },
  ],
};

const forCurators = {
  "Getting Started": [
    {
      question: "How do I get started on FOLLOW.ART?",
      answer: "Just head to follow.art/signup. It takes a minute to sign up and a few more to set up your Nexus Card.",
    },
    {
      question: "Who can join as a curator?",
      answer: "Everyone \u2014 whether you work in contemporary art, experimental formats, or historical exhibitions. Every field and career stage is welcome.",
    },
  ],
  "Nexus Card": [
    {
      question: "What is Nexus Card for curators?",
      answer: "Think of it as your professional identity. Your Nexus Card puts your curatorial projects, research, and experience in one sleek, shareable format \u2014 perfect for panels, proposals, and real networking moments.",
    },
  ],
  "Connectory": [
    {
      question: "How does Connectory help curators?",
      answer: "It\u2019s your scene to shape. The Connectory is the first space where curators can exercise their collective voice: connect with peers, discover artists, share ideas, seek mentorship, and offer advice.",
    },
  ],
};

const whatsUnique = {
  "Support My Practice": [
    {
      question: "What is Support My Practice?",
      answer: "It\u2019s a feature you can enable on your Nexus Card so anyone who values your work can support you financially, making micro-patronage a norm.",
    },
    {
      question: "Does FOLLOW.ART take a commission?",
      answer: "No. You get 100% of the contribution (minus Stripe fees).",
    },
  ],
  "Collaborations": [
    {
      question: "How can I become a FOLLOW.ART Ambassador?",
      answer: "If you love supporting artists and curators and creating content, email maria@follow.art.",
    },
  ],
};

const accountManagement = [
  {
    question: "Can I cancel anytime?",
    answer: "Yes. Cancel anytime, access lasts until the end of your billing cycle.",
  },
  {
    question: "How do you handle my data?",
    answer: "Your privacy matters. We don\u2019t sell data, and we don\u2019t use algorithms to rank or promote users. You control what you share.",
  },
  {
    question: "Where is FOLLOW.ART based?",
    answer: "FOLLOW.ART Ltd is registered in Latvia: Bikernieku str 22, Riga, Latvia, LV-1006.",
  },
];

function CategorySection({
  title,
  groups,
}: {
  title: string;
  groups: Record<string, { question: string; answer: string }[]>;
}) {
  return (
    <div className="mb-12">
      <h2 className="font-display text-2xl md:text-3xl mb-6">{title}</h2>
      {Object.entries(groups).map(([subheading, items]) => (
        <div key={subheading} className="mb-6">
          <h3 className="font-body font-semibold text-lg mb-2">{subheading}</h3>
          {items.map((item) => (
            <AccordionItem
              key={item.question}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

// TODO: Future Supabase integration — getFaqItems() is available in
// @/lib/supabase/queries but the hardcoded content here is more comprehensive
// than the seed data. Swap to Supabase when the CMS content is equally rich.
export default function FaqPage() {
  return (
    <Section theme="white">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">FAQ</h1>
        <p className="font-body text-neutral-600 mb-12">
          Need to talk through something specific? Reach out anytime at{" "}
          <a
            href="mailto:help@follow.art"
            className="underline underline-offset-2 hover:text-black transition-colors"
          >
            help@follow.art
          </a>
        </p>

        <CategorySection title="For Artists" groups={forArtists} />
        <CategorySection title="For Curators" groups={forCurators} />
        <CategorySection title="What's Unique About FOLLOW.ART" groups={whatsUnique} />

        <div className="mb-12">
          <h2 className="font-display text-2xl md:text-3xl mb-6">
            Account Management &amp; Legal
          </h2>
          {accountManagement.map((item) => (
            <AccordionItem
              key={item.question}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
