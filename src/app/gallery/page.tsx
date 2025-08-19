"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import SearchBar from "@/components/gallery/SearchBar";
import { Ingredient, RamenBowl } from "@/lib/types";

// Helper to create Ingredient object from string
function stringToIngredient(
  id: string,
  category: "broth" | "noodles" | "toppings",
): Ingredient {
  return {
    id,
    name: id
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" "),
    category,
    description: "",
    isTraditional: true,
  };
}

// Mock data for initial bowls (would come from API in production)
const mockBowls: RamenBowl[] = [
  {
    id: "1",
    name: "Midnight Miso Madness",
    description: "A dark and mysterious miso blend with coffee undertones",
    broth: stringToIngredient("miso", "broth"),
    noodles: stringToIngredient("thick_chewy", "noodles"),
    toppings: ["chashu", "ajitama", "nori", "coffee"].map((t) =>
      stringToIngredient(t, "toppings"),
    ),
    creatorName: "RamenRebel",
    creatorId: "user1",
    upvotes: 342,
    downvotes: 12,
    createdAt: new Date("2024-01-15"),
    featured: true,
  },
  {
    id: "2",
    name: "Tropical Tonkotsu Paradise",
    description:
      "Creamy tonkotsu meets tropical vibes with pineapple and coconut",
    broth: stringToIngredient("tonkotsu", "broth"),
    noodles: stringToIngredient("medium_wavy", "noodles"),
    toppings: ["chashu", "pineapple", "coconut", "lime"].map((t) =>
      stringToIngredient(t, "toppings"),
    ),
    creatorName: "NoodleNinja",
    creatorId: "user2",
    upvotes: 287,
    downvotes: 23,
    createdAt: new Date("2024-01-14"),
    featured: false,
  },
  {
    id: "3",
    name: "Matcha Dream Bowl",
    description: "Green tea base with unexpected sweet and savory combinations",
    broth: stringToIngredient("matcha", "broth"),
    noodles: stringToIngredient("thin_straight", "noodles"),
    toppings: ["tofu", "edamame", "nori", "mochi"].map((t) =>
      stringToIngredient(t, "toppings"),
    ),
    creatorName: "BowlBoss",
    creatorId: "user3",
    upvotes: 198,
    downvotes: 15,
    createdAt: new Date("2024-01-13"),
    featured: false,
  },
];

export default function GalleryPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-gradient-to-b from-background to-gray-50">
        <div className="container mx-auto px-4 py-8">
          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
              Hall of Noodle Fame
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Browse the community's wildest creations. Vote for your favorites
              and get inspired for your next bowl!
            </p>
          </div>

          {/* Filters and Search */}
          <div className="mb-8">
            <SearchBar
              onSearch={(query) => console.log("Search:", query)}
              onFilter={(filters) => console.log("Filters:", filters)}
              placeholder="Search bowls by name, creator, or ingredients..."
            />

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-2 mt-4">
              <FilterChip label="🔥 Trending" active={true} />
              <FilterChip label="⭐ Top Rated" />
              <FilterChip label="🆕 New" />
              <FilterChip label="🎯 Traditional" />
              <FilterChip label="🚀 Experimental" />
              <FilterChip label="🌱 Vegetarian" />
            </div>
          </div>

          {/* Gallery Grid with Infinite Scroll */}
          <GalleryGrid initialBowls={mockBowls} sortBy="trending" />

          {/* Stats Section */}
          <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-center">
              Community Stats
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              <StatCard number="10,342" label="Bowls Created" emoji="🍜" />
              <StatCard number="2,451" label="Active Creators" emoji="👨‍🍳" />
              <StatCard number="45,892" label="Votes Cast" emoji="👍" />
              <StatCard number="892" label="Today's Bowls" emoji="📈" />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

function FilterChip({
  label,
  active = false,
}: {
  label: string;
  active?: boolean;
}) {
  return (
    <button
      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
        active
          ? "bg-primary text-white"
          : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
      }`}
    >
      {label}
    </button>
  );
}

function StatCard({
  number,
  label,
  emoji,
}: {
  number: string;
  label: string;
  emoji: string;
}) {
  return (
    <div className="text-center">
      <div className="text-3xl mb-2">{emoji}</div>
      <div className="text-3xl font-bold text-primary mb-1">{number}</div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  );
}
