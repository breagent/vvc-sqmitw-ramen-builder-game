'use client';

import { FC, useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '@/components/ui/Icon';
import Tooltip from '@/components/ui/Tooltip';
import { Ingredient } from '@/lib/types';
import { cn } from '@/lib/utils';

interface IngredientTileProps {
  ingredient: Ingredient;
  selected?: boolean;
  onSelect: (ingredient: Ingredient) => void;
  locked?: boolean;
  unlockLevel?: number;
  currentLevel?: number;
}

const IngredientTile: FC<IngredientTileProps> = ({
  ingredient,
  selected = false,
  onSelect,
  locked = false,
  unlockLevel,
  currentLevel = 1
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const isLocked = locked || (unlockLevel && currentLevel < unlockLevel);
  
  const handleClick = () => {
    if (!isLocked) {
      onSelect(ingredient);
    }
  };
  
  const getIngredientIcon = () => {
    // Map ingredient categories to appropriate icons
    const iconMap: Record<string, any> = {
      broth: 'Soup',
      noodles: 'Wheat',
      toppings: 'Cherry',
      chashu: 'Beef',
      ajitama: 'Egg',
      nori: 'Waves',
      menma: 'TreePine',
      negi: 'Carrot',
      corn: 'Corn',
      butter: 'Package',
      avocado: 'Apple',
      kimchi: 'Flame',
      bacon: 'Ham',
      ice_cream: 'IceCream',
      marshmallows: 'Cloud',
      gummy_bears: 'Candy',
      truffle_oil: 'Droplets'
    };
    
    return iconMap[ingredient.id] || 'Circle';
  };
  
  return (
    <Tooltip
      content={isLocked ? `Unlocks at level ${unlockLevel}` : ingredient.description}
    >
      <motion.div
        whileHover={!isLocked ? { scale: 1.05 } : {}}
        whileTap={!isLocked ? { scale: 0.95 } : {}}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        onClick={handleClick}
        className={cn(
          'relative p-4 border-2 rounded-xl cursor-pointer transition-all duration-200',
          'flex flex-col items-center justify-center gap-2 min-h-[100px]',
          selected && !isLocked && 'border-[#E63946] bg-[#FFF5F5] shadow-lg ring-2 ring-[#E63946] ring-opacity-30',
          !selected && !isLocked && 'border-gray-300 bg-white hover:border-[#F4A261] hover:shadow-md',
          isLocked && 'border-gray-200 bg-gray-50 cursor-not-allowed opacity-60'
        )}
        style={{
          backgroundColor: selected && ingredient.color ? `${ingredient.color}20` : undefined
        }}
      >
        {/* Lock overlay */}
        {isLocked && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100 bg-opacity-70 rounded-xl">
            <Icon name="Lock" size={24} color="#9CA3AF" />
          </div>
        )}
        
        {/* Ingredient icon */}
        <div className={cn(
          'w-12 h-12 rounded-full flex items-center justify-center',
          selected ? 'bg-[#E63946]' : 'bg-[#F4A261]',
          isLocked && 'bg-gray-300'
        )}>
          <Icon 
            name={getIngredientIcon() as any} 
            size={24} 
            color="white"
          />
        </div>
        
        {/* Ingredient name */}
        <span className={cn(
          'text-sm font-medium text-center',
          selected ? 'text-[#E63946]' : 'text-gray-700',
          isLocked && 'text-gray-400'
        )}>
          {ingredient.name}
        </span>
        
        {/* Points indicator */}
        {!isLocked && ingredient.points && (
          <span className="text-xs text-[#F4A261] font-semibold">
            +{ingredient.points} pts
          </span>
        )}
        
        {/* Selected checkmark */}
        {selected && !isLocked && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-2 right-2 w-6 h-6 bg-[#43AA8B] rounded-full flex items-center justify-center"
          >
            <Icon name="Check" size={16} color="white" />
          </motion.div>
        )}
        
        {/* Traditional/Creative badge */}
        {!isLocked && (
          <div className={cn(
            'absolute bottom-2 left-2 px-2 py-0.5 rounded-full text-xs font-medium',
            ingredient.isTraditional 
              ? 'bg-blue-100 text-blue-700' 
              : 'bg-purple-100 text-purple-700'
          )}>
            {ingredient.isTraditional ? 'Traditional' : 'Creative'}
          </div>
        )}
      </motion.div>
    </Tooltip>
  );
};

export default IngredientTile;