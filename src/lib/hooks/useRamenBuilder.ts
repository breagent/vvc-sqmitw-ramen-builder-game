import { useBuilderStore } from '../stores/builderStore';
import { useUserStore } from '../stores/userStore';
import { useNotificationStore } from '../stores/notificationStore';
import { validateBowl, calculatePoints } from '../game-utils';
import { Ingredient } from '../types';

export function useRamenBuilder() {
  const {
    currentBowl,
    selectedIngredients,
    activeCategory,
    isBuilding,
    addIngredient,
    removeIngredient,
    clearBowl,
    setCategory,
    saveBowl,
    setBroth,
    setNoodles,
    addTopping,
    removeTopping
  } = useBuilderStore();
  
  const { addXP, unlockAchievement, level } = useUserStore();
  const { addNotification, showAchievement } = useNotificationStore();
  
  const handleIngredientSelect = (ingredient: Ingredient) => {
    // Check if ingredient is locked
    if (ingredient.requiredLevel && ingredient.requiredLevel > level) {
      addNotification({
        type: 'info',
        title: 'Ingredient Locked',
        message: `You need to reach level ${ingredient.requiredLevel} to unlock ${ingredient.name}`
      });
      return;
    }
    
    // Add or remove ingredient based on selection state
    const isSelected = selectedIngredients.find(i => i.id === ingredient.id);
    if (isSelected) {
      removeIngredient(ingredient.id);
    } else {
      addIngredient(ingredient);
      
      // Check for achievements
      if (ingredient.id === 'ice_cream' && currentBowl.broth?.id === 'tonkotsu') {
        const rebelliousAchievement = {
          id: 'rebel',
          name: 'Rule Breaker',
          description: 'Combined ice cream with tonkotsu. Respect.',
          category: 'exploration' as const,
          points: 50
        };
        unlockAchievement(rebelliousAchievement);
        showAchievement(rebelliousAchievement);
      }
    }
  };
  
  const handleSaveBowl = async (name: string, description: string) => {
    if (!validateBowl(currentBowl)) {
      addNotification({
        type: 'info',
        title: 'Incomplete Bowl',
        message: 'Your bowl needs a broth, noodles, and at least one topping!'
      });
      return null;
    }
    
    const bowl = await saveBowl(name, description);
    const points = calculatePoints(bowl);
    
    // Award XP
    addXP(points);
    
    // Show success notification
    addNotification({
      type: 'info',
      title: 'Bowl Saved!',
      message: `${name} has been added to your collection! You earned ${points} XP.`
    });
    
    // Check for first bowl achievement
    const savedBowls = JSON.parse(localStorage.getItem('savedBowls') || '[]');
    if (savedBowls.length === 1) {
      const firstBowlAchievement = {
        id: 'first_bowl',
        name: 'First Timer',
        description: 'Created your first bowl!',
        category: 'creation' as const,
        points: 25
      };
      unlockAchievement(firstBowlAchievement);
      showAchievement(firstBowlAchievement);
    }
    
    return bowl;
  };
  
  const canSave = validateBowl(currentBowl);
  const bowlPoints = currentBowl.broth && currentBowl.noodles ? 
    calculatePoints({
      ...currentBowl,
      id: '',
      name: '',
      createdAt: new Date(),
      upvotes: 0,
      downvotes: 0,
      toppings: currentBowl.toppings || []
    } as any) : 0;
  
  return {
    currentBowl,
    selectedIngredients,
    activeCategory,
    isBuilding,
    canSave,
    bowlPoints,
    handleIngredientSelect,
    handleSaveBowl,
    clearBowl,
    setCategory,
    setBroth,
    setNoodles,
    addTopping,
    removeTopping
  };
}