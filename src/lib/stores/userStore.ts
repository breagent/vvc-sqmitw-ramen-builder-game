import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Achievement } from '../types';

interface UserState {
  user: User | null;
  level: number;
  xp: number;
  achievements: Achievement[];
  unlockedIngredients: string[];
  
  // Actions
  updateProfile: (updates: Partial<User>) => void;
  addXP: (amount: number) => void;
  unlockAchievement: (achievement: Achievement) => void;
  unlockIngredient: (ingredientId: string) => void;
  setUser: (user: User | null) => void;
  resetUser: () => void;
}

const initialState = {
  user: null,
  level: 1,
  xp: 0,
  achievements: [],
  unlockedIngredients: [
    // Start with basic ingredients unlocked
    'tonkotsu', 'shoyu', 'miso', 'shio',
    'thin_straight', 'medium_wavy',
    'chashu', 'ajitama', 'nori', 'menma', 'negi'
  ]
};

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      ...initialState,
      
      updateProfile: (updates) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null
        }));
      },
      
      addXP: (amount) => {
        set((state) => {
          const newXP = state.xp + amount;
          const newLevel = Math.floor(newXP / 150) + 1; // Simple level calculation
          
          return {
            xp: newXP,
            level: newLevel,
            user: state.user ? {
              ...state.user,
              xp: newXP,
              level: newLevel
            } : null
          };
        });
      },
      
      unlockAchievement: (achievement) => {
        set((state) => {
          if (!state.achievements.find(a => a.id === achievement.id)) {
            const updatedAchievements = [...state.achievements, {
              ...achievement,
              unlockedAt: new Date()
            }];
            
            return {
              achievements: updatedAchievements,
              user: state.user ? {
                ...state.user,
                achievements: updatedAchievements
              } : null
            };
          }
          return state;
        });
      },
      
      unlockIngredient: (ingredientId) => {
        set((state) => {
          if (!state.unlockedIngredients.includes(ingredientId)) {
            const updatedIngredients = [...state.unlockedIngredients, ingredientId];
            
            return {
              unlockedIngredients: updatedIngredients,
              user: state.user ? {
                ...state.user,
                unlockedIngredients: updatedIngredients
              } : null
            };
          }
          return state;
        });
      },
      
      setUser: (user) => {
        if (user) {
          set({
            user,
            level: user.level,
            xp: user.xp,
            achievements: user.achievements,
            unlockedIngredients: user.unlockedIngredients
          });
        } else {
          set(initialState);
        }
      },
      
      resetUser: () => {
        set(initialState);
      }
    }),
    {
      name: 'ramen-user-storage'
    }
  )
);