"use client";

import { FC } from "react";
import dynamic from "next/dynamic";
import Loader from "@/components/ui/Loader";
import { RamenBowl } from "@/lib/types";

// Dynamic imports for client components
const BowlCard = dynamic(() => import("./BowlCard"), { ssr: false });
const SearchBar = dynamic(() => import("./SearchBar"), { ssr: false });
const InfiniteScrollWrapper = dynamic(() => import("./InfiniteScrollWrapper"), {
  ssr: false,
});

interface GalleryGridProps {
  initialBowls?: RamenBowl[];
  sortBy?: "trending" | "new" | "top";
}

const GalleryGrid: FC<GalleryGridProps> = ({
  initialBowls = [],
  sortBy = "trending",
}) => {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-[#2D2A27] mb-2">
          Hall of Noodle Fame
        </h1>
        <p className="text-lg text-gray-600">
          Browse community creations and vote for your favorites!
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8">
        <SearchBar
          onSearch={(query) => console.log("Search:", query)}
          onFilter={(filters) => console.log("Filter:", filters)}
          placeholder="Search ramen creations..."
        />
      </div>

      {/* Gallery Grid with Infinite Scroll */}
      <InfiniteScrollWrapper initialBowls={initialBowls} sortBy={sortBy} />

      {/* Loading State */}
      {initialBowls.length === 0 && (
        <div className="flex justify-center items-center min-h-[400px]">
          <Loader size="lg" message="Loading delicious creations..." />
        </div>
      )}
    </div>
  );
};

export default GalleryGrid;
