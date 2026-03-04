import { createServerSupabase } from "./server";
import type {
  Testimonial,
  TeamMember,
  FeaturedMember,
  FaqItem,
  PricingTier,
  Promo,
} from "./types";

function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export async function getTestimonials(): Promise<Testimonial[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }

  try {
    const supabase = createServerSupabase();
    const { data, error } = await supabase
      .from("testimonials")
      .select("*")
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return [];
    }

    return data as Testimonial[];
  } catch {
    return [];
  }
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }

  try {
    const supabase = createServerSupabase();
    const { data, error } = await supabase
      .from("team_members")
      .select("*")
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return [];
    }

    return data as TeamMember[];
  } catch {
    return [];
  }
}

export async function getFeaturedMembers(): Promise<FeaturedMember[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }

  try {
    const supabase = createServerSupabase();
    const { data, error } = await supabase
      .from("featured_members")
      .select("*")
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return [];
    }

    return data as FeaturedMember[];
  } catch {
    return [];
  }
}

export async function getFaqItems(): Promise<FaqItem[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }

  try {
    const supabase = createServerSupabase();
    const { data, error } = await supabase
      .from("faq_items")
      .select("*")
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return [];
    }

    return data as FaqItem[];
  } catch {
    return [];
  }
}

export async function getPricingTiers(): Promise<PricingTier[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }

  try {
    const supabase = createServerSupabase();
    const { data, error } = await supabase
      .from("pricing_tiers")
      .select("*")
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return [];
    }

    return data as PricingTier[];
  } catch {
    return [];
  }
}

export async function getActivePromos(): Promise<Promo[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }

  try {
    const supabase = createServerSupabase();
    const { data, error } = await supabase
      .from("promos")
      .select("*")
      .eq("is_active", true)
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return [];
    }

    return data as Promo[];
  } catch {
    return [];
  }
}
