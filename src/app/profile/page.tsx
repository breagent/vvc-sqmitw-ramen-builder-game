"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import LevelProgressBar from "@/components/gamification/LevelProgressBar";
import { Trophy, Star, Clock, TrendingUp, Award, Settings, LogOut, ChevronRight } from "lucide-react";

// Mock user data
const userData = {
  username: "RamenMaster",
  email: "ramenmaster@example.com",
  joinDate: "January 2024",
  level: 7,
  currentXP: 3450,
  requiredXP: 5000,
  totalPoints: 8234,
  rank: 42,
  bowlsCreated: 23,
  votesReceived: 892,
  achievements: [
    { id: 1, name: "First Timer", icon: "🎯", unlocked: true, date: "Jan 5, 2024" },
    { id: 2, name: "Purist", icon: "🏛️", unlocked: true, date: "Jan 8, 2024" },
    { id: 3, name: "Rule Breaker", icon: "🚀", unlocked: true, date: "Jan 12, 2024" },
    { id: 4, name: "Trending Chef", icon: "🔥", unlocked: false },
    { id: 5, name: "Mad Scientist", icon: "🧪", unlocked: true, date: "Jan 20, 2024" },
    { id: 6, name: "Community Hero", icon: "❤️", unlocked: false },
  ],
  recentBowls: [
    { id: "1", name: "Midnight Miso Madness", votes: 234, created: "2 days ago" },
    { id: "2", name: "Spicy Tonkotsu Fusion", votes: 189, created: "5 days ago" },
    { id: "3", name: "Matcha Dream Bowl", votes: 156, created: "1 week ago" },
  ],
  stats: {
    mostPopularBowl: "Midnight Miso Madness",
    averageRating: 4.5,
    totalVotesCast: 456,
    favoriteIngredient: "Chashu",
    experimentalScore: 85,
  }
};

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"overview" | "bowls" | "achievements" | "stats">("overview");

  return (
    <>
      <Header />
      
      <main className="min-h-screen bg-gradient-to-b from-background to-gray-50">
        <div className="container mx-auto px-4 py-8">
          {/* Profile Header */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div className="w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white text-4xl font-bold">
                  {userData.username.charAt(0)}
                </div>
              </div>

              {/* Profile Info */}
              <div className="flex-grow text-center lg:text-left">
                <h1 className="text-3xl font-heading font-bold mb-2">{userData.username}</h1>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-sm text-gray-600 mb-4">
                  <span className="flex items-center gap-1">
                    <Trophy className="w-4 h-4" />
                    Rank #{userData.rank}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    {userData.totalPoints.toLocaleString()} points
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    Joined {userData.joinDate}
                  </span>
                </div>
                
                {/* Level Progress */}
                <div className="max-w-md mx-auto lg:mx-0">
                  <LevelProgressBar
                    currentLevel={userData.level}
                    currentXP={userData.currentXP}
                    requiredXP={userData.requiredXP}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2">
                <Button variant="secondary" size="sm">
                  <Settings className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
                <Button variant="ghost" size="sm">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            <TabButton 
              label="Overview" 
              active={activeTab === "overview"}
              onClick={() => setActiveTab("overview")}
            />
            <TabButton 
              label="My Bowls" 
              active={activeTab === "bowls"}
              onClick={() => setActiveTab("bowls")}
            />
            <TabButton 
              label="Achievements" 
              active={activeTab === "achievements"}
              onClick={() => setActiveTab("achievements")}
            />
            <TabButton 
              label="Stats" 
              active={activeTab === "stats"}
              onClick={() => setActiveTab("stats")}
            />
          </div>

          {/* Tab Content */}
          {activeTab === "overview" && (
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Quick Stats */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold mb-4">Quick Stats</h2>
                <div className="grid grid-cols-2 gap-4">
                  <StatItem label="Bowls Created" value={userData.bowlsCreated} />
                  <StatItem label="Votes Received" value={userData.votesReceived} />
                  <StatItem label="Average Rating" value={`${userData.stats.averageRating} ⭐`} />
                  <StatItem label="Experimental Score" value={`${userData.stats.experimentalScore}%`} />
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold mb-4">Recent Bowls</h2>
                <div className="space-y-3">
                  {userData.recentBowls.map((bowl) => (
                    <Link key={bowl.id} href={`/gallery/${bowl.id}`}>
                      <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                        <div>
                          <div className="font-medium">{bowl.name}</div>
                          <div className="text-sm text-gray-600">{bowl.created}</div>
                        </div>
                        <div className="text-sm text-gray-600">
                          👍 {bowl.votes}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
                <Link href="/builder">
                  <Button variant="primary" size="sm" className="w-full mt-4">
                    Create New Bowl
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>

              {/* Recent Achievements */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold mb-4">Recent Achievements</h2>
                <div className="grid grid-cols-3 gap-4">
                  {userData.achievements.filter(a => a.unlocked).slice(0, 3).map((achievement) => (
                    <div key={achievement.id} className="text-center">
                      <div className="text-3xl mb-2">{achievement.icon}</div>
                      <div className="text-sm font-medium">{achievement.name}</div>
                      <div className="text-xs text-gray-500">{achievement.date}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Favorite Ingredients */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold mb-4">Signature Style</h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Favorite Ingredient</span>
                    <span className="font-medium">{userData.stats.favoriteIngredient}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Most Popular Bowl</span>
                    <span className="font-medium">{userData.stats.mostPopularBowl}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Votes Cast</span>
                    <span className="font-medium">{userData.stats.totalVotesCast}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "bowls" && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold mb-4">My Creations</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {userData.recentBowls.map((bowl) => (
                  <BowlCard key={bowl.id} bowl={bowl} />
                ))}
                {/* Add more bowl cards */}
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-3">➕</div>
                    <Link href="/builder">
                      <Button variant="primary" size="sm">
                        Create New Bowl
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "achievements" && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold mb-4">Achievements</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {userData.achievements.map((achievement) => (
                  <AchievementCard key={achievement.id} achievement={achievement} />
                ))}
              </div>
            </div>
          )}

          {activeTab === "stats" && (
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold mb-4">Performance Stats</h2>
                <div className="space-y-4">
                  <ProgressStat label="Creation Rate" value={75} />
                  <ProgressStat label="Approval Rating" value={89} />
                  <ProgressStat label="Experimental Score" value={userData.stats.experimentalScore} />
                  <ProgressStat label="Community Engagement" value={67} />
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold mb-4">Milestones</h2>
                <div className="space-y-3">
                  <MilestoneItem label="First Bowl Created" achieved />
                  <MilestoneItem label="10 Bowls Created" achieved />
                  <MilestoneItem label="25 Bowls Created" progress={23} total={25} />
                  <MilestoneItem label="100 Votes Received" achieved />
                  <MilestoneItem label="1000 Votes Received" progress={892} total={1000} />
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

// Helper Components
function TabButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
        active 
          ? "bg-primary text-white" 
          : "bg-white text-gray-700 hover:bg-gray-100"
      }`}
    >
      {label}
    </button>
  );
}

function StatItem({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <div className="text-2xl font-bold text-primary">{value}</div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  );
}

function BowlCard({ bowl }: { bowl: any }) {
  return (
    <Link href={`/gallery/${bowl.id}`}>
      <div className="bg-gray-50 rounded-xl p-4 hover:shadow-lg transition-shadow cursor-pointer">
        <div className="aspect-square bg-white rounded-lg mb-3 flex items-center justify-center text-4xl">
          🍜
        </div>
        <h3 className="font-bold mb-1">{bowl.name}</h3>
        <div className="flex justify-between text-sm text-gray-600">
          <span>{bowl.created}</span>
          <span>👍 {bowl.votes}</span>
        </div>
      </div>
    </Link>
  );
}

function AchievementCard({ achievement }: { achievement: any }) {
  return (
    <div className={`rounded-xl p-6 ${achievement.unlocked ? "bg-gray-50" : "bg-gray-100 opacity-50"}`}>
      <div className="text-4xl mb-3">{achievement.icon}</div>
      <h3 className="font-bold mb-1">{achievement.name}</h3>
      {achievement.unlocked ? (
        <p className="text-sm text-gray-600">Unlocked {achievement.date}</p>
      ) : (
        <p className="text-sm text-gray-500">Locked</p>
      )}
    </div>
  );
}

function ProgressStat({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-sm text-gray-600">{label}</span>
        <span className="text-sm font-medium">{value}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className="bg-primary h-2 rounded-full transition-all duration-300"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

function MilestoneItem({ label, achieved = false, progress, total }: { 
  label: string; 
  achieved?: boolean; 
  progress?: number; 
  total?: number;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className={`${achieved ? "text-green-600 font-medium" : "text-gray-600"}`}>
        {achieved && "✓ "}{label}
      </span>
      {!achieved && progress && total && (
        <span className="text-sm text-gray-500">{progress}/{total}</span>
      )}
    </div>
  );
}