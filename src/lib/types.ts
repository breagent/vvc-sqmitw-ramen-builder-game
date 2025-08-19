// Type definitions for the Ramen Builder Game

export interface Ingredient {
  id: string;
  name: string;
  category: 'broth' | 'noodles' | 'toppings' | 'special';
  description: string;
  color?: string;
  icon?: string;
  requiredLevel?: number;
  points?: number;
  isTraditional: boolean;
  unlocked?: boolean;
}

export interface RamenBowl {
  id: string;
  name: string;
  description?: string;
  broth: Ingredient | null;
  noodles: Ingredient | null;
  toppings: Ingredient[];
  creatorId?: string;
  creatorName?: string;
  createdAt: Date;
  upvotes: number;
  downvotes: number;
  shareUrl?: string;
  featured?: boolean;
  totalPoints?: number;
}

export interface User {
  id: string;
  name: string;
  level: number;
  xp: number;
  totalPoints: number;
  achievements: Achievement[];
  unlockedIngredients: string[];
  createdBowls: string[];
  votes: Record<string, 'up' | 'down'>;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon?: string;
  unlockedAt?: Date;
  category: 'creation' | 'social' | 'exploration' | 'mastery';
  points: number;
}

export interface Notification {
  id: string;
  type: 'achievement' | 'level_up' | 'trending' | 'vote' | 'info';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

export interface FilterOptions {
  category?: string;
  sortBy?: 'trending' | 'new' | 'top';
  timeRange?: 'daily' | 'weekly' | 'allTime';
  searchQuery?: string;
}

export interface GameStats {
  totalBowls: number;
  totalVotes: number;
  topCreators: User[];
  trendingBowls: RamenBowl[];
}

export type SortOption = 'trending' | 'new' | 'top';

export interface IngredientData {
  broths: {
    traditional: Ingredient[];
    creative: Ingredient[];
  };
  noodles: {
    traditional: Ingredient[];
    creative: Ingredient[];
  };
  toppings: {
    traditional: Ingredient[];
    creative: Ingredient[];
  };
}