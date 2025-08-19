import { RamenBowl, Ingredient, IngredientData } from './types';

export function calculatePoints(bowl: RamenBowl): number {
  let points = 0;
  
  // Base points for components
  if (bowl.broth) points += bowl.broth.points || 10;
  if (bowl.noodles) points += bowl.noodles.points || 10;
  
  // Points for toppings
  bowl.toppings.forEach(topping => {
    points += topping.points || 5;
  });
  
  // Bonus for creative combinations
  const hasCreative = [bowl.broth, bowl.noodles, ...bowl.toppings].some(
    item => item && !item.isTraditional
  );
  const hasTraditional = [bowl.broth, bowl.noodles, ...bowl.toppings].some(
    item => item && item.isTraditional
  );
  
  if (hasCreative && hasTraditional) {
    points += 20; // Fusion bonus
  }
  
  // Bonus for variety
  if (bowl.toppings.length >= 5) {
    points += 15;
  }
  
  return points;
}

export function validateBowl(bowl: Partial<RamenBowl>): boolean {
  return !!(bowl.broth && bowl.noodles && bowl.toppings && bowl.toppings.length > 0);
}

export function generateShareUrl(bowlId: string): string {
  if (typeof window !== 'undefined') {
    return `${window.location.origin}/bowl/${bowlId}`;
  }
  return `/bowl/${bowlId}`;
}

export function formatIngredientName(name: string): string {
  return name
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

export function getRandomIngredients(
  ingredients: IngredientData,
  userLevel: number = 1
): { broth: Ingredient; noodles: Ingredient; toppings: Ingredient[] } {
  const allBroths = [...ingredients.broths.traditional, ...ingredients.broths.creative]
    .filter(b => !b.requiredLevel || b.requiredLevel <= userLevel);
  const allNoodles = [...ingredients.noodles.traditional, ...ingredients.noodles.creative]
    .filter(n => !n.requiredLevel || n.requiredLevel <= userLevel);
  const allToppings = [...ingredients.toppings.traditional, ...ingredients.toppings.creative]
    .filter(t => !t.requiredLevel || t.requiredLevel <= userLevel);
  
  const randomBroth = allBroths[Math.floor(Math.random() * allBroths.length)];
  const randomNoodles = allNoodles[Math.floor(Math.random() * allNoodles.length)];
  
  const toppingCount = Math.floor(Math.random() * 4) + 2; // 2-5 toppings
  const randomToppings: Ingredient[] = [];
  
  for (let i = 0; i < toppingCount && i < allToppings.length; i++) {
    const availableToppings = allToppings.filter(
      t => !randomToppings.find(rt => rt.id === t.id)
    );
    if (availableToppings.length > 0) {
      randomToppings.push(
        availableToppings[Math.floor(Math.random() * availableToppings.length)]
      );
    }
  }
  
  return {
    broth: randomBroth,
    noodles: randomNoodles,
    toppings: randomToppings
  };
}

export function getXPForLevel(level: number): number {
  return level * 100 + (level - 1) * 50;
}

export function getLevelFromXP(xp: number): { level: number; currentXP: number; requiredXP: number } {
  let level = 1;
  let totalRequired = 0;
  
  while (totalRequired <= xp) {
    level++;
    totalRequired += getXPForLevel(level);
  }
  
  level--;
  const previousTotal = level > 1 ? 
    Array.from({ length: level - 1 }, (_, i) => getXPForLevel(i + 1))
      .reduce((sum, xp) => sum + xp, 0) : 0;
  
  return {
    level,
    currentXP: xp - previousTotal,
    requiredXP: getXPForLevel(level)
  };
}