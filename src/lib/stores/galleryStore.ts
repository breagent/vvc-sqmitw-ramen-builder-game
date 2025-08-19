import { create } from 'zustand';
import { RamenBowl, FilterOptions, SortOption } from '../types';

interface GalleryState {
  bowls: RamenBowl[];
  filters: FilterOptions;
  sortBy: SortOption;
  userVotes: Map<string, 'up' | 'down'>;
  isLoading: boolean;
  hasMore: boolean;
  
  // Actions
  loadBowls: (bowls: RamenBowl[]) => void;
  loadMore: () => Promise<void>;
  vote: (bowlId: string, type: 'up' | 'down') => void;
  setFilter: (filters: FilterOptions) => void;
  setSort: (sortBy: SortOption) => void;
  searchBowls: (query: string) => void;
}

export const useGalleryStore = create<GalleryState>((set, get) => ({
  bowls: [],
  filters: {},
  sortBy: 'trending',
  userVotes: new Map(),
  isLoading: false,
  hasMore: true,
  
  loadBowls: (bowls) => {
    set({ bowls, isLoading: false });
  },
  
  loadMore: async () => {
    set({ isLoading: true });
    
    // Simulate loading more bowls from an API
    // In a real app, this would fetch from a backend
    setTimeout(() => {
      const savedBowls = JSON.parse(localStorage.getItem('savedBowls') || '[]');
      set((state) => ({
        bowls: [...state.bowls, ...savedBowls],
        isLoading: false,
        hasMore: savedBowls.length > 0
      }));
    }, 1000);
  },
  
  vote: (bowlId, type) => {
    set((state) => {
      const newVotes = new Map(state.userVotes);
      const currentVote = newVotes.get(bowlId);
      
      // Toggle vote or change vote
      if (currentVote === type) {
        newVotes.delete(bowlId);
      } else {
        newVotes.set(bowlId, type);
      }
      
      // Update bowl vote counts
      const updatedBowls = state.bowls.map(bowl => {
        if (bowl.id === bowlId) {
          let upvotes = bowl.upvotes;
          let downvotes = bowl.downvotes;
          
          // Remove previous vote
          if (currentVote === 'up') upvotes--;
          if (currentVote === 'down') downvotes--;
          
          // Add new vote
          if (newVotes.get(bowlId) === 'up') upvotes++;
          if (newVotes.get(bowlId) === 'down') downvotes++;
          
          return { ...bowl, upvotes, downvotes };
        }
        return bowl;
      });
      
      return {
        userVotes: newVotes,
        bowls: updatedBowls
      };
    });
  },
  
  setFilter: (filters) => {
    set({ filters });
    // In a real app, this would trigger a new API call
  },
  
  setSort: (sortBy) => {
    set((state) => {
      let sortedBowls = [...state.bowls];
      
      switch (sortBy) {
        case 'trending':
          sortedBowls.sort((a, b) => (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes));
          break;
        case 'new':
          sortedBowls.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
          break;
        case 'top':
          sortedBowls.sort((a, b) => b.upvotes - a.upvotes);
          break;
      }
      
      return {
        sortBy,
        bowls: sortedBowls
      };
    });
  },
  
  searchBowls: (query) => {
    set({ filters: { ...get().filters, searchQuery: query } });
    // In a real app, this would trigger a search API call
  }
}));