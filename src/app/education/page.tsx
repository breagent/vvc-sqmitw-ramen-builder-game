import { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import { BookOpen, Clock, Map, Utensils, MessageCircle, ChevronRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Learn About Ramen - History, Culture & Techniques",
  description: "Learn everything about ramen - History, regional styles, techniques, and terminology. Become a true ramen scholar.",
};

export default function EducationPage() {
  return (
    <>
      <Header />
      
      <main className="min-h-screen bg-gradient-to-b from-background to-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-16">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
                Welcome to Ramen University
              </h1>
              <p className="text-lg text-gray-600">
                Ready to become a ramen scholar? Dive into 1,000 years of noodle evolution, 
                from Chinese lamian to Japan's national obsession. Master the four pillars 
                of ramen — broth, noodles, tare, and toppings — then throw tradition out 
                the window and create something wild.
              </p>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          {/* Navigation Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            <TabButton icon={<Clock />} label="History" active />
            <TabButton icon={<Map />} label="Regional Styles" />
            <TabButton icon={<Utensils />} label="Techniques" />
            <TabButton icon={<MessageCircle />} label="Terminology" />
          </div>

          {/* History Section */}
          <section className="mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-heading font-bold mb-4">The Epic Journey of Ramen</h2>
              <p className="text-gray-600">From Chinese import to global phenomenon</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <TimelineCard
                year="1859"
                title="The Beginning"
                description="When Japan opened its ports, Chinese immigrants brought lamian. Little did anyone know this would spark a culinary revolution."
                highlight
              />
              <TimelineCard
                year="1910"
                title="The First Shop"
                description="Rairaiken in Tokyo's Asakusa district serves Japan's first official bowl of ramen. The obsession begins."
              />
              <TimelineCard
                year="1958"
                title="Instant Innovation"
                description="Momofuku Ando invents instant ramen, changing dorm rooms and late-night snacks forever."
              />
              <TimelineCard
                year="Today"
                title="Global Phenomenon"
                description="From Michelin-starred shops to wild fusion experiments, ramen has conquered the world."
              />
            </div>
          </section>

          {/* Regional Styles Section */}
          <section className="mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-heading font-bold mb-4">Japan's Ramen Map</h2>
              <p className="text-gray-600">Every region has its signature style</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <RegionCard
                region="Hokkaido"
                style="Miso Territory"
                description="Cold winters demand hearty bowls. Sapporo's miso ramen with corn and butter warms the soul."
                specialties={["Miso base", "Corn topping", "Butter addition", "Thick noodles"]}
                color="bg-orange-500"
              />
              <RegionCard
                region="Tokyo"
                style="Shoyu Central"
                description="Clear, elegant, refined. Tokyo's shoyu ramen reflects the capital's sophisticated palate."
                specialties={["Clear broth", "Soy sauce tare", "Thin noodles", "Minimal toppings"]}
                color="bg-blue-500"
              />
              <RegionCard
                region="Hakata"
                style="Tonkotsu Kingdom"
                description="Fukuoka's creamy tonkotsu reigns supreme. Order your noodles 'barikata' (extra firm) like a local."
                specialties={["24-hour boil", "Creamy white broth", "Thin straight noodles", "Garlic option"]}
                color="bg-gray-600"
              />
              <RegionCard
                region="Kitakata"
                style="Noodle Paradise"
                description="Thick, chewy, hand-cut noodles swimming in light soy broth. Simplicity perfected."
                specialties={["Hand-cut noodles", "Light broth", "Pork focus", "Morning ramen tradition"]}
                color="bg-green-600"
              />
            </div>
          </section>

          {/* Techniques Section */}
          <section className="mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-heading font-bold mb-4">Master Techniques</h2>
              <p className="text-gray-600">The secrets behind perfect ramen</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <TechniqueCard
                title="The 24-Hour Boil"
                description="True tonkotsu requires patience. Pork bones simmer for a full day, releasing creamy collagen magic."
                time="24 hours"
                difficulty="Expert"
              />
              <TechniqueCard
                title="Tare Alchemy"
                description="The secret sauce that seasons your broth. Each shop guards their tare recipe like treasure."
                time="2 hours"
                difficulty="Intermediate"
              />
              <TechniqueCard
                title="Noodle Science"
                description="Alkaline water creates that perfect chew. Too much and they're bitter, too little and they're mushy."
                time="30 minutes"
                difficulty="Advanced"
              />
              <TechniqueCard
                title="The Ajitama Method"
                description="6 minutes 30 seconds for the perfect soft-boiled egg. Then marinate in soy, mirin, and sake."
                time="7 minutes + marination"
                difficulty="Beginner"
              />
            </div>
          </section>

          {/* Terminology Section */}
          <section className="mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-heading font-bold mb-4">Speak Like a Ramen Pro</h2>
              <p className="text-gray-600">Essential terms every ramen lover should know</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <TermCard
                term="Kaedama"
                pronunciation="kah-eh-dah-mah"
                definition="Extra noodle refill. Pro move: order before you finish your first serving."
              />
              <TermCard
                term="Kotteri"
                pronunciation="koh-teh-ree"
                definition="Rich, thick, heavy broth. When you want maximum flavor impact."
              />
              <TermCard
                term="Assari"
                pronunciation="ah-sah-ree"
                definition="Light, clear broth. For when you want taste without the food coma."
              />
              <TermCard
                term="Katasa"
                pronunciation="kah-tah-sah"
                definition="Noodle firmness level. Order 'barikata' to impress the chef."
              />
              <TermCard
                term="Chashu"
                pronunciation="chah-shoo"
                definition="Braised pork belly, often torch-seared for extra flavor."
              />
              <TermCard
                term="Menma"
                pronunciation="men-mah"
                definition="Fermented bamboo shoots that add crunch and tang."
              />
            </div>
          </section>

          {/* CTA Section */}
          <section className="bg-gradient-to-r from-primary to-secondary text-white rounded-2xl p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Put Your Knowledge to Practice?
            </h2>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              You've learned the history, mastered the terminology, and understand the techniques. 
              Time to create your own masterpiece!
            </p>
            <Link href="/builder">
              <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-gray-100">
                Start Building
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

// Helper Components
function TabButton({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <button className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
      active 
        ? "bg-primary text-white" 
        : "bg-white text-gray-700 hover:bg-gray-100"
    }`}>
      {icon}
      {label}
    </button>
  );
}

function TimelineCard({ year, title, description, highlight = false }: {
  year: string;
  title: string;
  description: string;
  highlight?: boolean;
}) {
  return (
    <div className={`bg-white rounded-xl p-6 ${highlight ? "shadow-xl border-2 border-primary" : "shadow-lg"}`}>
      <div className="flex items-start gap-4">
        <div className={`text-2xl font-bold ${highlight ? "text-primary" : "text-gray-400"}`}>
          {year}
        </div>
        <div>
          <h3 className="font-bold text-lg mb-2">{title}</h3>
          <p className="text-gray-600">{description}</p>
        </div>
      </div>
    </div>
  );
}

function RegionCard({ region, style, description, specialties, color }: {
  region: string;
  style: string;
  description: string;
  specialties: string[];
  color: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className={`h-2 ${color}`} />
      <div className="p-6">
        <h3 className="text-2xl font-bold mb-1">{region}</h3>
        <p className="text-primary font-medium mb-3">{style}</p>
        <p className="text-gray-600 mb-4">{description}</p>
        <div className="space-y-2">
          {specialties.map((specialty, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              <span className="text-sm">{specialty}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TechniqueCard({ title, description, time, difficulty }: {
  title: string;
  description: string;
  time: string;
  difficulty: string;
}) {
  const difficultyColor = {
    Beginner: "text-green-600",
    Intermediate: "text-yellow-600",
    Advanced: "text-orange-600",
    Expert: "text-red-600"
  }[difficulty] || "text-gray-600";

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">⏱ {time}</span>
        <span className={`font-medium ${difficultyColor}`}>{difficulty}</span>
      </div>
    </div>
  );
}

function TermCard({ term, pronunciation, definition }: {
  term: string;
  pronunciation: string;
  definition: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="font-bold text-lg mb-1">{term}</h3>
      <p className="text-sm text-gray-500 italic mb-3">{pronunciation}</p>
      <p className="text-gray-600">{definition}</p>
    </div>
  );
}