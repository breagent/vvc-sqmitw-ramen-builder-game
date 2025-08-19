import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BowlVisualization from "@/components/builder/BowlVisualization";
import VoteButtons from "@/components/gallery/VoteButtons";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { ChevronLeft, Share2, Clock, User, Hash } from "lucide-react";
import { Ingredient } from "@/lib/types";

// Helper to create Ingredient object from string
function stringToIngredient(
  id: string,
  category: "broth" | "noodles" | "toppings",
): Ingredient {
  return {
    id,
    name: formatIngredientName(id),
    category,
    description: "",
    isTraditional: true,
  };
}

// This would normally fetch from an API
async function getBowl(id: string) {
  // Mock data for demonstration
  const mockBowl = {
    id,
    name: "Midnight Miso Madness",
    description:
      "A dark and mysterious miso blend with coffee undertones. This bowl breaks all the rules but somehow works perfectly. The coffee adds depth to the miso while the traditional toppings ground it in authenticity.",
    creator: "RamenRebel",
    creatorId: "user1",
    broth: "miso",
    noodles: "thick_chewy",
    toppings: ["chashu", "ajitama", "nori", "menma", "negi", "coffee"],
    votes: { up: 342, down: 12 },
    createdAt: new Date("2024-01-15"),
    imageUrl: "/bowls/bowl1.jpg",
    trending: true,
    points: 450,
    rank: 5,
  };

  return id === "1" ? mockBowl : null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const bowl = await getBowl(id);

  if (!bowl) return {};

  return {
    title: `${bowl.name} by ${bowl.creator}`,
    description: bowl.description,
    openGraph: {
      title: bowl.name,
      description: bowl.description,
      type: "article",
    },
  };
}

export default async function BowlPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const bowl = await getBowl(id);

  if (!bowl) {
    notFound();
  }

  return (
    <>
      <Header />

      <main className="min-h-screen bg-gradient-to-b from-background to-gray-50">
        <div className="container mx-auto px-4 py-8">
          {/* Back Navigation */}
          <Link href="/gallery">
            <Button variant="ghost" size="sm" className="mb-6">
              <ChevronLeft className="w-4 h-4 mr-1" />
              Back to Gallery
            </Button>
          </Link>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Bowl Visualization */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <BowlVisualization
                bowl={{
                  id: bowl.id,
                  name: bowl.name,
                  broth: stringToIngredient(bowl.broth, "broth"),
                  noodles: stringToIngredient(bowl.noodles, "noodles"),
                  toppings: bowl.toppings.map((t) =>
                    stringToIngredient(t, "toppings"),
                  ),
                  creatorName: bowl.creator,
                  createdAt: bowl.createdAt,
                  upvotes: bowl.votes.up,
                  downvotes: bowl.votes.down,
                }}
                isAnimating={true}
              />

              {/* Ingredients List */}
              <div className="mt-8 pt-8 border-t">
                <h3 className="font-bold text-lg mb-4">Ingredients</h3>
                <div className="space-y-3">
                  <IngredientRow
                    label="Broth"
                    value={formatIngredientName(bowl.broth)}
                  />
                  <IngredientRow
                    label="Noodles"
                    value={formatIngredientName(bowl.noodles)}
                  />
                  <div>
                    <span className="text-sm text-gray-600">Toppings:</span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {bowl.toppings.map((topping) => (
                        <span
                          key={topping}
                          className="px-3 py-1 bg-gray-100 rounded-full text-sm"
                        >
                          {formatIngredientName(topping)}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bowl Details */}
            <div>
              {/* Title and Badges */}
              <div className="mb-6">
                <div className="flex items-start justify-between mb-4">
                  <h1 className="text-3xl lg:text-4xl font-heading font-bold">
                    {bowl.name}
                  </h1>
                  {bowl.trending && (
                    <Badge type="achievement">🔥 Trending</Badge>
                  )}
                </div>

                <p className="text-lg text-gray-600 mb-6">{bowl.description}</p>

                {/* Creator Info */}
                <div className="flex items-center gap-6 text-sm text-gray-600 mb-6">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>
                      by{" "}
                      <strong className="text-foreground">
                        {bowl.creator}
                      </strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{new Date(bowl.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Hash className="w-4 h-4" />
                    <span>Rank #{bowl.rank}</span>
                  </div>
                </div>

                {/* Vote Section */}
                <div className="bg-gray-50 rounded-xl p-6 mb-6">
                  <h3 className="font-bold mb-4">Cast Your Vote</h3>
                  <VoteButtons
                    upvotes={bowl.votes.up}
                    downvotes={bowl.votes.down}
                    userVote={null}
                    onVote={(type) => console.log("Vote:", type)}
                  />
                  <div className="mt-4 text-sm text-gray-600">
                    {bowl.votes.up + bowl.votes.down} total votes •{" "}
                    {Math.round(
                      (bowl.votes.up / (bowl.votes.up + bowl.votes.down)) * 100,
                    )}
                    % approval
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <Button variant="primary" size="lg" className="flex-1">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Bowl
                  </Button>
                  <Link href="/builder" className="flex-1">
                    <Button variant="secondary" size="lg" className="w-full">
                      Create Similar
                    </Button>
                  </Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t">
                  <StatBlock label="Points" value={bowl.points.toString()} />
                  <StatBlock label="Rank" value={`#${bowl.rank}`} />
                  <StatBlock
                    label="Votes"
                    value={(bowl.votes.up + bowl.votes.down).toString()}
                  />
                </div>
              </div>

              {/* Similar Bowls */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="font-bold text-lg mb-4">Similar Creations</h3>
                <div className="space-y-3">
                  <SimilarBowlCard
                    name="Coffee Shoyu Surprise"
                    creator="NoodleNinja"
                    votes={198}
                  />
                  <SimilarBowlCard
                    name="Dark Miso Magic"
                    creator="BowlBoss"
                    votes={156}
                  />
                  <SimilarBowlCard
                    name="Espresso Ramen Fusion"
                    creator="RamenMaster"
                    votes={142}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

function formatIngredientName(ingredient: string): string {
  return ingredient
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function IngredientRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-sm text-gray-600">{label}:</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

function StatBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <div className="text-2xl font-bold text-primary">{value}</div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  );
}

function SimilarBowlCard({
  name,
  creator,
  votes,
}: {
  name: string;
  creator: string;
  votes: number;
}) {
  return (
    <Link href={`/gallery/${Math.random().toString(36).substr(2, 9)}`}>
      <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
        <div className="flex items-center gap-3">
          <div className="text-2xl">🍜</div>
          <div>
            <div className="font-medium">{name}</div>
            <div className="text-sm text-gray-600">by {creator}</div>
          </div>
        </div>
        <div className="text-sm text-gray-600">👍 {votes}</div>
      </div>
    </Link>
  );
}
