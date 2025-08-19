'use client';

import { FC, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import IngredientTile from './IngredientTile';
import BowlVisualization from './BowlVisualization';
import BuilderControls from './BuilderControls';
import Button from '@/components/ui/Button';
import { useRamenBuilder } from '@/lib/hooks/useRamenBuilder';
import { useUserStore } from '@/lib/stores/userStore';
import { IngredientData, Ingredient } from '@/lib/types';
import { getRandomIngredients } from '@/lib/game-utils';
import { cn } from '@/lib/utils';

interface RamenBuilderProps {
  ingredients: IngredientData;
  userLevel?: number;
}

const RamenBuilder: FC<RamenBuilderProps> = ({
  ingredients,
  userLevel = 1
}) => {
  const {
    currentBowl,
    selectedIngredients,
    activeCategory,
    bowlPoints,
    handleIngredientSelect,
    handleSaveBowl,
    clearBowl,
    setCategory,
    setBroth,
    setNoodles,
    addTopping
  } = useRamenBuilder();
  
  const { level } = useUserStore();
  const currentLevel = userLevel || level;
  
  const [isAnimating, setIsAnimating] = useState(false);
  
  const categories = [
    { id: 'broth', label: 'Choose Your Base', icon: 'Soup' },
    { id: 'noodles', label: 'Select Noodles', icon: 'Wheat' },
    { id: 'toppings', label: 'Add Toppings', icon: 'Cherry' }
  ];
  
  const getCurrentIngredients = () => {
    switch (activeCategory) {
      case 'broth':
        return [...ingredients.broths.traditional, ...ingredients.broths.creative];
      case 'noodles':
        return [...ingredients.noodles.traditional, ...ingredients.noodles.creative];
      case 'toppings':
        return [...ingredients.toppings.traditional, ...ingredients.toppings.creative];
      default:
        return [];
    }
  };
  
  const handleRandomize = () => {
    setIsAnimating(true);
    const random = getRandomIngredients(ingredients, currentLevel);
    
    clearBowl();
    
    setTimeout(() => {
      setBroth(random.broth);
      setNoodles(random.noodles);
      random.toppings.forEach(topping => addTopping(topping));
      setIsAnimating(false);
    }, 500);
  };
  
  const handleSave = async (name: string, description: string) => {
    const bowl = await handleSaveBowl(name, description);
    if (bowl) {
      // Success! Bowl is saved
      clearBowl();
    }
  };
  
  const currentIngredients = getCurrentIngredients();
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Panel - Ingredient Selection */}
        <div className="lg:col-span-1 space-y-6">
          {/* Category Tabs */}
          <div className="bg-white rounded-xl shadow-lg p-2">
            <div className="flex flex-col gap-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  onClick={() => setCategory(category.id)}
                  variant={activeCategory === category.id ? 'primary' : 'ghost'}
                  className={cn(
                    'justify-start',
                    activeCategory === category.id && 'shadow-md'
                  )}
                >
                  <span className="mr-2">{category.icon}</span>
                  {category.label}
                </Button>
              ))}
            </div>
          </div>
          
          {/* Ingredients Grid */}
          <div className="bg-white rounded-xl shadow-lg p-4">
            <h3 className="text-lg font-semibold mb-4 text-[#2D2A27]">
              {categories.find(c => c.id === activeCategory)?.label}
            </h3>
            
            <div className="grid grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-2">
              <AnimatePresence mode="popLayout">
                {currentIngredients.map((ingredient, index) => (
                  <motion.div
                    key={ingredient.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <IngredientTile
                      ingredient={ingredient}
                      selected={selectedIngredients.some(i => i.id === ingredient.id)}
                      onSelect={handleIngredientSelect}
                      locked={ingredient.requiredLevel ? ingredient.requiredLevel > currentLevel : false}
                      unlockLevel={ingredient.requiredLevel}
                      currentLevel={currentLevel}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
        
        {/* Center Panel - Bowl Visualization */}
        <div className="lg:col-span-1 flex flex-col items-center justify-center">
          <div className="bg-white rounded-xl shadow-lg p-8 w-full">
            <h2 className="text-2xl font-bold text-center mb-6 text-[#2D2A27]">
              Your Creation
            </h2>
            
            <div className="flex justify-center">
              <BowlVisualization
                bowl={currentBowl}
                isAnimating={isAnimating}
                size="lg"
              />
            </div>
            
            {/* Selected Ingredients Summary */}
            <div className="mt-8 space-y-2">
              {currentBowl.broth && (
                <div className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2">
                  <span className="text-sm font-medium">Broth:</span>
                  <span className="text-sm text-[#E63946]">{currentBowl.broth.name}</span>
                </div>
              )}
              {currentBowl.noodles && (
                <div className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2">
                  <span className="text-sm font-medium">Noodles:</span>
                  <span className="text-sm text-[#F4A261]">{currentBowl.noodles.name}</span>
                </div>
              )}
              {currentBowl.toppings && currentBowl.toppings.length > 0 && (
                <div className="bg-gray-50 rounded-lg px-3 py-2">
                  <span className="text-sm font-medium">Toppings:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {currentBowl.toppings.map((topping) => (
                      <span
                        key={topping.id}
                        className="inline-block px-2 py-0.5 bg-[#2A9D8F] text-white text-xs rounded-full"
                      >
                        {topping.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Right Panel - Controls */}
        <div className="lg:col-span-1">
          <BuilderControls
            bowl={currentBowl}
            onSave={handleSave}
            onClear={clearBowl}
            onRandomize={handleRandomize}
            points={bowlPoints}
          />
          
          {/* Tips */}
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
            <h4 className="font-semibold text-blue-900 mb-2">Pro Tips:</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Mix traditional and creative ingredients for bonus points!</li>
              <li>• More toppings = more points (up to 5)</li>
              <li>• Level up to unlock rare ingredients</li>
              <li>• Share your creations to earn community votes</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RamenBuilder;