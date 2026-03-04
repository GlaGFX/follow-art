export interface Testimonial {
  id: string;
  name: string;
  role: string;
  country: string;
  country_code: string;
  photo_url: string | null;
  quote: string;
  display_order: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string | null;
  photo_url: string | null;
  bio: string | null;
  display_order: number;
}

export interface FaqItem {
  id: string;
  category: string;
  subcategory: string;
  question: string;
  answer: string;
  display_order: number;
}

export interface FeaturedMember {
  id: string;
  name: string;
  role: string;
  photo_url: string | null;
  location: string | null;
  display_order: number;
}

export interface PricingTier {
  id: string;
  name: string;
  price_monthly: number | null;
  price_annual: number | null;
  currency: string;
  features: string[];
  is_promoted: boolean;
  display_order: number;
}

export interface Promo {
  id: string;
  title: string;
  description: string;
  code: string | null;
  valid_until: string | null;
  is_active: boolean;
}
