import { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { Trophy, Medal, Award, TrendingUp, Crown, Star, ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Leaderboard - Top Ramen Creators",
  description: "See the top ramen creators and most popular bowls. Climb the ranks to become a Ramen Legend!",
};

// Mock data for leaderboard
const topCreators = [
  { rank: 1, name: "RamenMaster3000", level: 10, points: 12450, bowls: 89, avgRating: 4.8 },
  { rank: 2, name: "NoodleNinja", level: 9, points: 10892, bowls: 76, avgRating: 4.7 },
  { rank: 3, name: "BowlBoss", level: 9, points: 9876, bowls: 68, avgRating: 4.6 },
  { rank: 4, name: "RamenRebel", level: 8, points: 8234, bowls: 54, avgRating: 4.5 },
  { rank: 5, name: "TonkotsuKing", level: 8, points: 7890, bowls: 52, avgRating: 4.4 },
];

const topBowls = [
  { rank: 1, name: "Ultimate Tonkotsu Fusion", creator: "RamenMaster3000", votes: 892, rating: 4.9 },
  { rank: 2, name: "Midnight Miso Madness", creator: "RamenRebel", votes: 756, rating: 4.8 },
  { rank: 3, name: "Matcha Dream Bowl", creator: "BowlBoss", votes: 698, rating: 4.7 },
  { rank: 4, name: "Spicy Volcano Ramen", creator: "NoodleNinja", votes: 623, rating: 4.6 },
  { rank: 5, name: "Coffee Tonkotsu Paradise", creator: "TonkotsuKing", votes: 589, rating: 4.5 },
];

const achievements = [
  { name: "First Timer", description: "Created your first bowl", icon: "🎯", unlocked: 2451 },
  { name: "Purist", description: "Built a perfectly traditional bowl", icon: "🏛️", unlocked: 892 },
  { name: "Rule Breaker", description: "Combined ice cream with tonkotsu", icon: "🚀", unlocked: 234 },
  { name: "Trending Chef", description: "Your creation hit 100 upvotes", icon: "🔥", unlocked: 456 },
  { name: "Mad Scientist", description: "Tried 10 unusual combinations", icon: "🧪", unlocked: 678 },
  { name: "Ramen Sensei", description: "Reached Level 10", icon: "🏆", unlocked: 12 },
];

export default function LeaderboardPage() {
  return (
    <>
      <Header />
      
      <main className="min-h-screen bg-gradient-to-b from-background to-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-12">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h1 className="text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
                Ramen Royalty
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                The ultimate ranking of ramen creators and their legendary bowls. 
                Do you have what it takes to reach the top?
              </p>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          {/* Time Range Selector */}
          <div className="flex justify-center gap-2 mb-12">
            <TimeRangeButton label="Daily" />
            <TimeRangeButton label="Weekly" active />
            <TimeRangeButton label="Monthly" />
            <TimeRangeButton label="All Time" />
          </div>

          {/* Top Creators Section */}
          <section className="mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-heading font-bold mb-2">Top Creators</h2>
              <p className="text-gray-600">The masters of ramen innovation</p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              {/* Podium */}
              <div className="bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 p-8">
                <div className="grid grid-cols-3 gap-4 max-w-4xl mx-auto">
                  <PodiumPlace
                    place={2}
                    name={topCreators[1].name}
                    points={topCreators[1].points}
                    level={topCreators[1].level}
                    height="h-32"
                  />
                  <PodiumPlace
                    place={1}
                    name={topCreators[0].name}
                    points={topCreators[0].points}
                    level={topCreators[0].level}
                    height="h-40"
                    winner
                  />
                  <PodiumPlace
                    place={3}
                    name={topCreators[2].name}
                    points={topCreators[2].points}
                    level={topCreators[2].level}
                    height="h-24"
                  />
                </div>
              </div>

              {/* Rest of Leaderboard */}
              <div className="p-6">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-sm text-gray-600 border-b">
                      <th className="pb-3">Rank</th>
                      <th className="pb-3">Creator</th>
                      <th className="pb-3">Level</th>
                      <th className="pb-3">Points</th>
                      <th className="pb-3">Bowls</th>
                      <th className="pb-3">Avg Rating</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topCreators.slice(3).map((creator, index) => (
                      <tr key={creator.rank} className="border-b hover:bg-gray-50">
                        <td className="py-4">
                          <span className="font-bold text-lg">#{creator.rank}</span>
                        </td>
                        <td className="py-4">
                          <Link href={`/profile/${creator.name}`} className="font-medium hover:text-primary">
                            {creator.name}
                          </Link>
                        </td>
                        <td className="py-4">
                          <Badge type="rank">Lvl {creator.level}</Badge>
                        </td>
                        <td className="py-4">
                          <span className="font-medium">{creator.points.toLocaleString()}</span>
                        </td>
                        <td className="py-4">{creator.bowls}</td>
                        <td className="py-4">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span>{creator.avgRating}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                
                <div className="mt-6 text-center">
                  <Button variant="secondary">
                    View Full Leaderboard
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Top Bowls Section */}
          <section className="mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-heading font-bold mb-2">Top Bowls</h2>
              <p className="text-gray-600">This week's most loved creations</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topBowls.map((bowl) => (
                <TopBowlCard
                  key={bowl.rank}
                  rank={bowl.rank}
                  name={bowl.name}
                  creator={bowl.creator}
                  votes={bowl.votes}
                  rating={bowl.rating}
                />
              ))}
              <div className="bg-white rounded-xl shadow-lg p-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-3">🍜</div>
                  <p className="text-gray-600 mb-4">Your bowl could be here!</p>
                  <Link href="/builder">
                    <Button variant="primary" size="sm">
                      Create Now
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Achievements Section */}
          <section className="mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-heading font-bold mb-2">Community Achievements</h2>
              <p className="text-gray-600">Milestones unlocked by our creators</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement) => (
                <AchievementCard
                  key={achievement.name}
                  name={achievement.name}
                  description={achievement.description}
                  icon={achievement.icon}
                  unlocked={achievement.unlocked}
                />
              ))}
            </div>
          </section>

          {/* Stats Section */}
          <section className="bg-gradient-to-r from-primary to-secondary text-white rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-center mb-8">Community Stats</h2>
            <div className="grid md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <StatCard number="10,342" label="Total Bowls" icon={<TrendingUp />} />
              <StatCard number="2,451" label="Active Creators" icon={<Trophy />} />
              <StatCard number="45,892" label="Votes Cast" icon={<Star />} />
              <StatCard number="156" label="Daily Challenges" icon={<Award />} />
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

// Helper Components
function TimeRangeButton({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <button className={`px-4 py-2 rounded-lg font-medium transition-colors ${
      active 
        ? "bg-primary text-white" 
        : "bg-white text-gray-700 hover:bg-gray-100"
    }`}>
      {label}
    </button>
  );
}

function PodiumPlace({ place, name, points, level, height, winner = false }: {
  place: number;
  name: string;
  points: number;
  level: number;
  height: string;
  winner?: boolean;
}) {
  const icons = {
    1: <Crown className="w-8 h-8 text-yellow-600" />,
    2: <Medal className="w-6 h-6 text-gray-400" />,
    3: <Award className="w-6 h-6 text-orange-600" />
  };

  return (
    <div className="flex flex-col items-center justify-end">
      <div className="text-center mb-2">
        {icons[place as keyof typeof icons]}
        <h3 className={`font-bold ${winner ? "text-xl" : "text-lg"} mt-2`}>{name}</h3>
        <p className="text-sm">Level {level}</p>
        <p className="font-bold text-lg">{points.toLocaleString()}</p>
      </div>
      <div className={`w-full ${height} bg-white/90 rounded-t-lg flex items-center justify-center text-4xl font-bold text-gray-800`}>
        {place}
      </div>
    </div>
  );
}

function TopBowlCard({ rank, name, creator, votes, rating }: {
  rank: number;
  name: string;
  creator: string;
  votes: number;
  rating: number;
}) {
  const rankColors = {
    1: "bg-gradient-to-r from-yellow-400 to-yellow-500",
    2: "bg-gradient-to-r from-gray-300 to-gray-400",
    3: "bg-gradient-to-r from-orange-400 to-orange-500"
  };

  return (
    <Link href={`/gallery/${rank}`}>
      <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
        <div className={`h-2 ${rankColors[rank as keyof typeof rankColors] || "bg-primary"}`} />
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <div className="text-3xl font-bold text-gray-400">#{rank}</div>
            <div className="text-3xl">🍜</div>
          </div>
          <h3 className="font-bold text-lg mb-1">{name}</h3>
          <p className="text-sm text-gray-600 mb-3">by {creator}</p>
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-1">
              👍 {votes}
            </span>
            <span className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              {rating}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

function AchievementCard({ name, description, icon, unlocked }: {
  name: string;
  description: string;
  icon: string;
  unlocked: number;
}) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-start justify-between mb-3">
        <div className="text-4xl">{icon}</div>
        <Badge type="achievement">{unlocked.toLocaleString()} unlocked</Badge>
      </div>
      <h3 className="font-bold text-lg mb-1">{name}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}

function StatCard({ number, label, icon }: {
  number: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="text-center">
      <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mb-3">
        {icon}
      </div>
      <div className="text-3xl font-bold">{number}</div>
      <div className="text-sm opacity-90">{label}</div>
    </div>
  );
}