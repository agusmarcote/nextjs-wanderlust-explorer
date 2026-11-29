import type { Experience } from "@/data/experiences";
import { experiences } from "@/data/experiences";

/* ── Constants ── */

export const ALL_CATEGORIES = [
  "Adventure",
  "Food",
  "Culture",
  "Wellness",
  "Nature",
] as const;

export type Category = (typeof ALL_CATEGORIES)[number];

/* ── Category metadata (emoji + colour) ── */

export const categoryMeta: Record<
  Category,
  { emoji: string; color: string }
> = {
  Adventure: { emoji: "⚡", color: "text-blue-600" },
  Food: { emoji: "🍴", color: "text-orange-600" },
  Culture: { emoji: "🎭", color: "text-purple-600" },
  Wellness: { emoji: "🧘", color: "text-emerald-600" },
  Nature: { emoji: "🌿", color: "text-lime-600" },
};

export function getCategoryEmoji(cat: string): string {
  return categoryMeta[cat as Category]?.emoji ?? "";
}

/* ── Filter logic ── */

export function filterExperiences(
  items: Experience[],
  opts: {
    search?: string | null;
    category?: string | null;
    destination?: string | null;
  },
): Experience[] {
  let result = items;

  const { search, category, destination } = opts;

  if (search) {
    try {
      const re = new RegExp(search, "i");
      result = result.filter((e) => re.test(e.title));
    } catch {
      // Fallback to substring match if the search term is not a valid regex
      const q = search.toLowerCase();
      result = result.filter((e) => e.title.toLowerCase().includes(q));
    }
  }

  if (category && ALL_CATEGORIES.includes(category as Category)) {
    result = result.filter((e) => e.category === category);
  }

  if (destination) {
    result = result.filter((e) => e.destination === destination);
  }

  return result;
}

/* ── Unique destinations ── */

export function getUniqueDestinations(): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const e of experiences) {
    if (!seen.has(e.destination)) {
      seen.add(e.destination);
      result.push(e.destination);
    }
  }
  result.sort();
  return result;
}

export const destinations = getUniqueDestinations();

/* ── Review data ── */

export interface Review {
  name: string;
  avatar: string;
  date: string;
  rating: number;
  text: string;
}

export const MOCK_REVIEWS: Review[] = [
  {
    name: "Alexandra",
    avatar: "👩",
    date: "October 2026",
    rating: 5,
    text: "Absolutely incredible experience! The guide was so knowledgeable and friendly. Every detail was thoughtfully planned. Would do it again in a heartbeat.",
  },
  {
    name: "Marcus",
    avatar: "👨",
    date: "September 2026",
    rating: 4,
    text: "Great experience overall. The location was stunning and the activities were well organised. Just wish we had a bit more time at each stop.",
  },
  {
    name: "Yuki",
    avatar: "👩",
    date: "August 2026",
    rating: 5,
    text: "One of the best travel experiences I've ever had. Authentic, immersive, and unforgettable. Highly recommended to anyone visiting the area.",
  },
];

/* ── Included items data ── */

export const INCLUDED_ITEMS: [string, string][] = [
  ["Expert local guide", "👤"],
  ["All equipment & gear", "🎒"],
  ["Small group (max 8)", "👥"],
  ["Curated itinerary", "📋"],
  ["Free cancellation", "🔄"],
  ["24/7 support", "📞"],
];