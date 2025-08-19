import { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import RamenBuilder from "@/components/builder/RamenBuilder";
import { ingredientsData } from "@/lib/data/ingredients";

export const metadata: Metadata = {
  title: "Build Your Ramen",
  description:
    "Interactive ramen builder - Choose from traditional broths to experimental bases, classic toppings to bizarre additions.",
};

export default function BuilderPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-gradient-to-b from-background to-gray-50">
        <div className="container mx-auto px-4 py-8">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
              Your Ramen, Your Rules
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose your broth, pick your noodles, load it up with toppings.
              Traditional or experimental — the choice is yours!
            </p>
          </div>

          {/* Builder Component */}
          <RamenBuilder ingredients={ingredientsData} userLevel={1} />

          {/* Tips Section */}
          <div className="mt-12 bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-center">Pro Tips</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <TipCard
                title="Start with the Base"
                tip="Your broth sets the foundation. Tonkotsu for richness, shio for lightness, or go wild with matcha!"
                emoji="🥣"
              />
              <TipCard
                title="Balance Your Bowl"
                tip="Mix textures and flavors. Crunchy menma with soft chashu, rich egg with fresh negi."
                emoji="⚖️"
              />
              <TipCard
                title="Unlock More"
                tip="Level up to unlock rare ingredients. The weirder your successful combinations, the more XP you earn!"
                emoji="🔓"
              />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

function TipCard({
  title,
  tip,
  emoji,
}: {
  title: string;
  tip: string;
  emoji: string;
}) {
  return (
    <div className="text-center">
      <div className="text-4xl mb-3">{emoji}</div>
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{tip}</p>
    </div>
  );
}
