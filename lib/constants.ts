export const SITE = {
  name: "FOLLOW.ART",
  tagline: "Nexus of Curators and Artists",
  url: "https://follow.art",
  email: "help@follow.art",
  company: "FOLLOW.ART Ltd",
  address: "Bikernieku str 22, Riga, Latvia, LV-1006",
  regNo: "42103112628",
  vatNo: "LV42103112628",
} as const;

export const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Nexus Card", href: "/nexus-card" },
  { label: "Community Board", href: "/community-board" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
] as const;

export const FOOTER_LINKS = [
  { label: "Brand Kit", href: "https://drive.google.com/file/d/1TRkafTTsg9FOyLTzmTkNSRsd5lD0kx3X/view?usp=sharing", external: true },
  { label: "Buy Gift Card", href: "/gift-card", external: false },
  { label: "Terms & Conditions", href: "/terms-and-conditions", external: false },
  { label: "Privacy Policy", href: "/privacy-policy", external: false },
  { label: "Cookie Policy", href: "/cookies-policy", external: false },
] as const;

export const COLORS = {
  orange: "#F4793A",
  blue: "#8498AC",
  pink: "#C5939D",
  green: "#8E9487",
  black: "#000000",
  white: "#FFFFFF",
} as const;

export type SectionTheme = keyof typeof COLORS;
