import { create } from 'zustand';
import { RamenBowl, Ingredient } from '../types';

interface BuilderState {
  currentBowl: Partial<RamenBowl>;
  selectedIngredients: Ingredient[];
  activeCategory: string;
  isBuilding: boolean;
  
  // Actions
  addIngredient: (ingredient: Ingredient) => void;
  removeIngredient: (ingredientId: string) => void;
  clearBowl: () => void;
  setCategory: (category: string) => void;
  saveBowl: (name: string, description: string) => Promise<RamenBowl>;
  loadBowl: (bowl: RamenBowl) => void;
  setBroth: (broth: Ingredient) => void;
  setNoodles: (noodles: Ingredient) => void;
  addTopping: (topping: Ingredient) => void;
  removeTopping: (toppingId: string) => void;
}

export const useBuilderStore = create<BuilderState>((set, get) => ({
  currentBowl: {
    broth: null,
    noodles: null,
    toppings: [],
  },
  selectedIngredients: [],
  activeCategory: 'broth',
  isBuilding: false,
  
  addIngredient: (ingredient) => {
    const { currentBowl } = get();
    
    if (ingredient.category === 'broth') {
      set((state) => ({
        currentBowl: { ...state.currentBowl, broth: ingredient },
        selectedIngredients: [...state.selectedIngredients.filter(i => i.category !== 'broth'), ingredient]
      }));
    } else if (ingredient.category === 'noodles') {
      set((state) => ({
        currentBowl: { ...state.currentBowl, noodles: ingredient },
        selectedIngredients: [...state.selectedIngredients.filter(i => i.category !== 'noodles'), ingredient]
      }));
    } else if (ingredient.category === 'toppings') {
      const toppings = currentBowl.toppings || [];
      if (!toppings.find(t => t.id === ingredient.id)) {
        set((state) => ({
          currentBowl: { ...state.currentBowl, toppings: [...toppings, ingredient] },
          selectedIngredients: [...state.selectedIngredients, ingredient]
        }));
      }
    }
  },
  
  removeIngredient: (ingredientId) => {
    set((state) => {
      const ingredient = state.selectedIngredients.find(i => i.id === ingredientId);
      if (!ingredient) return state;
      
      if (ingredient.category === 'broth') {
        return {
          currentBowl: { ...state.currentBowl, broth: null },
          selectedIngredients: state.selectedIngredients.filter(i => i.id !== ingredientId)
        };
      } else if (ingredient.category === 'noodles') {
        return {
          currentBowl: { ...state.currentBowl, noodles: null },
          selectedIngredients: state.selectedIngredients.filter(i => i.id !== ingredientId)
        };
      } else {
        return {
          currentBowl: {
            ...state.currentBowl,
            toppings: state.currentBowl.toppings?.filter(t => t.id !== ingredientId) || []
          },
          selectedIngredients: state.selectedIngredients.filter(i => i.id !== ingredientId)
        };
      }
    });
  },
  
  clearBowl: () => {
    set({
      currentBowl: {
        broth: null,
        noodles: null,
        toppings: [],
      },
      selectedIngredients: [],
      activeCategory: 'broth'
    });
  },
  
  setCategory: (category) => {
    set({ activeCategory: category });
  },
  
  saveBowl: async (name, description) => {
    const { currentBowl } = get();
    
    // Create a complete bowl object
    const bowl: RamenBowl = {
      id: `bowl-${Date.now()}`,
      name,
      description,
      broth: currentBowl.broth!,
      noodles: currentBowl.noodles!,
      toppings: currentBowl.toppings || [],
      createdAt: new Date(),
      upvotes: 0,
      downvotes: 0
    };
    
    // In a real app, this would save to a backend
    // For now, we'll just save to localStorage
    const savedBowls = JSON.parse(localStorage.getItem('savedBowls') || '[]');
    savedBowls.push(bowl);
    localStorage.setItem('savedBowls', JSON.stringify(savedBowls));
    
    return bowl;
  },
  
  loadBowl: (bowl) => {
    set({
      currentBowl: {
        broth: bowl.broth,
        noodles: bowl.noodles,
        toppings: bowl.toppings
      },
      selectedIngredients: [
        bowl.broth,
        bowl.noodles,
        ...bowl.toppings
      ].filter(Boolean) as Ingredient[]
    });
  },
  
  setBroth: (broth) => {
    set((state) => ({
      currentBowl: { ...state.currentBowl, broth },
      selectedIngredients: [...state.selectedIngredients.filter(i => i.category !== 'broth'), broth]
    }));
  },
  
  setNoodles: (noodles) => {
    set((state) => ({
      currentBowl: { ...state.currentBowl, noodles },
      selectedIngredients: [...state.selectedIngredients.filter(i => i.category !== 'noodles'), noodles]
    }));
  },
  
  addTopping: (topping) => {
    set((state) => {
      const toppings = state.currentBowl.toppings || [];
      if (!toppings.find(t => t.id === topping.id)) {
        return {
          currentBowl: { ...state.currentBowl, toppings: [...toppings, topping] },
          selectedIngredients: [...state.selectedIngredients, topping]
        };
      }
      return state;
    });
  },
  
  removeTopping: (toppingId) => {
    set((state) => ({
      currentBowl: {
        ...state.currentBowl,
        toppings: state.currentBowl.toppings?.filter(t => t.id !== toppingId) || []
      },
      selectedIngredients: state.selectedIngredients.filter(i => i.id !== toppingId)
    }));
  }
}));