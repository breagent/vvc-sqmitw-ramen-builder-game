import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ChevronRight, Sparkles, Trophy, Users, BookOpen, Zap, Play } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <Header />
      
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                Where tradition meets creativity
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-heading font-bold text-foreground mb-6 leading-tight">
                Craft Your Ultimate<br />
                <span className="text-primary">Ramen Bowl</span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                From traditional tonkotsu to wild matcha experiments — build, share, and compete in the ultimate ramen experience
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Link href="/builder">
                  <Button variant="gameAction" size="lg" className="group min-w-[200px]">
                    <Play className="w-5 h-5 mr-2" />
                    Start Building
                    <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link href="/gallery">
                  <Button variant="secondary" size="lg" className="min-w-[200px]">
                    <Users className="w-5 h-5 mr-2" />
                    Explore Creations
                  </Button>
                </Link>
              </div>

              {/* Visual Bowl Preview */}
              <div className="relative max-w-2xl mx-auto">
                <div className="aspect-video bg-white/50 backdrop-blur-sm rounded-2xl shadow-2xl flex items-center justify-center border border-gray-200">
                  <div className="text-6xl">🍜</div>
                </div>
                <div className="absolute -top-4 -right-4 bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-bold shadow-lg animate-bounce">
                  New!
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-heading font-bold mb-4">Your Ramen, Your Rules</h2>
              <p className="text-xl text-gray-600">Master the art, then break all the rules</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <FeatureCard
                icon={<Zap className="w-8 h-8 text-primary" />}
                title="Interactive Builder"
                description="Drag, drop, and watch your ramen come to life with stunning animations"
              />
              <FeatureCard
                icon={<BookOpen className="w-8 h-8 text-primary" />}
                title="Learn & Master"
                description="Deep dive into 1,000 years of ramen history and regional styles"
              />
              <FeatureCard
                icon={<Users className="w-8 h-8 text-primary" />}
                title="Community Gallery"
                description="Share your wildest creations and vote on community favorites"
              />
              <FeatureCard
                icon={<Trophy className="w-8 h-8 text-primary" />}
                title="Compete & Level Up"
                description="Unlock rare ingredients and climb the leaderboard"
              />
            </div>
          </div>
        </section>

        {/* Education Preview */}
        <section className="py-20 bg-gradient-to-b from-background to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-4xl font-heading font-bold mb-6">Master the Ancient Art</h2>
                  <p className="text-lg text-gray-600 mb-6">
                    Ready to become a ramen scholar? Dive into 1,000 years of noodle evolution, 
                    from Chinese lamian to Japan's national obsession. Master the four pillars 
                    of ramen — broth, noodles, tare, and toppings.
                  </p>
                  <div className="space-y-4 mb-8">
                    <InfoPoint text="Explore regional styles from Hokkaido to Kyushu" />
                    <InfoPoint text="Learn the 24-hour tonkotsu boiling technique" />
                    <InfoPoint text="Discover the secret of perfect ajitama eggs" />
                    <InfoPoint text="Master ramen terminology like a pro" />
                  </div>
                  <Link href="/education">
                    <Button variant="primary" size="lg">
                      Start Learning
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <div className="space-y-6">
                    <RegionCard
                      region="Hokkaido"
                      style="Miso Territory"
                      description="Cold winters demand hearty bowls with corn and butter"
                    />
                    <RegionCard
                      region="Tokyo"
                      style="Shoyu Central"
                      description="Clear, elegant, refined - sophisticated palate"
                    />
                    <RegionCard
                      region="Hakata"
                      style="Tonkotsu Kingdom"
                      description="Creamy tonkotsu reigns supreme"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Preview */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-heading font-bold mb-4">Hall of Noodle Fame</h2>
              <p className="text-xl text-gray-600">The community's wildest and most beloved creations</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <BowlPreviewCard
                name="Midnight Miso Madness"
                creator="RamenRebel"
                votes={342}
                trending={true}
              />
              <BowlPreviewCard
                name="Coffee Tonkotsu Fusion"
                creator="NoodleNinja"
                votes={287}
              />
              <BowlPreviewCard
                name="Matcha Dream Bowl"
                creator="BowlBoss"
                votes={198}
              />
            </div>
            
            <div className="text-center">
              <Link href="/gallery">
                <Button variant="secondary" size="lg">
                  Browse All Creations
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-heading font-bold mb-6">
              Ready to Build Your Masterpiece?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Join thousands of ramen enthusiasts creating the impossible. 
              Will your bowl be the next viral sensation?
            </p>
            <Link href="/builder">
              <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-gray-100">
                Start Building Now
                <Sparkles className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

// Helper Components
function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="text-center group hover:scale-105 transition-transform">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-4 group-hover:bg-primary/20 transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

function InfoPoint({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-5 h-5 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
        <div className="w-2 h-2 bg-primary rounded-full" />
      </div>
      <span className="text-gray-700">{text}</span>
    </div>
  );
}

function RegionCard({ region, style, description }: { region: string; style: string; description: string }) {
  return (
    <div className="border-l-4 border-primary pl-4">
      <h4 className="font-bold text-lg">{region}</h4>
      <p className="text-primary font-medium mb-1">{style}</p>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}

function BowlPreviewCard({ name, creator, votes, trending = false }: { 
  name: string; 
  creator: string; 
  votes: number; 
  trending?: boolean;
}) {
  return (
    <div className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
      <div className="aspect-square bg-white rounded-lg mb-4 flex items-center justify-center text-6xl">
        🍜
      </div>
      <div className="flex items-start justify-between mb-2">
        <div>
          <h3 className="font-bold text-lg">{name}</h3>
          <p className="text-sm text-gray-600">by {creator}</p>
        </div>
        {trending && (
          <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
            🔥 Hot
          </span>
        )}
      </div>
      <div className="flex items-center gap-4 text-sm text-gray-600">
        <span className="flex items-center gap-1">
          👍 {votes}
        </span>
      </div>
    </div>
  );
}