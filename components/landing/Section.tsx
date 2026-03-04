import { type SectionTheme } from "@/lib/constants";

interface SectionProps {
  theme: SectionTheme;
  className?: string;
  children: React.ReactNode;
  id?: string;
}

const themeClasses: Record<SectionTheme, string> = {
  orange: "bg-brand-orange text-black",
  blue: "bg-brand-blue text-black",
  pink: "bg-brand-pink text-black",
  green: "bg-brand-green text-black",
  black: "bg-black text-white",
  white: "bg-white text-black",
};

export function Section({ theme, className = "", children, id }: SectionProps) {
  return (
    <section
      id={id}
      className={`relative min-h-screen px-4 md:px-8 py-16 md:py-24 overflow-hidden ${themeClasses[theme]} ${className}`}
    >
      {children}
    </section>
  );
}
