'use client';

import { FC, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RamenBowl } from '@/lib/types';
import { cn } from '@/lib/utils';

interface BowlVisualizationProps {
  bowl: Partial<RamenBowl>;
  isAnimating?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const BowlVisualization: FC<BowlVisualizationProps> = ({
  bowl,
  isAnimating = false,
  size = 'md'
}) => {
  const [steamAnimation, setSteamAnimation] = useState(true);
  
  const sizeClasses = {
    sm: 'w-48 h-48',
    md: 'w-64 h-64',
    lg: 'w-80 h-80'
  };
  
  const getBrothColor = () => {
    if (!bowl.broth) return '#F5F5F5';
    
    const brothColors: Record<string, string> = {
      tonkotsu: '#F5E6D3',
      shoyu: '#8B4513',
      miso: '#D2691E',
      shio: '#F0E5D8',
      matcha: '#7CB342',
      coffee: '#3E2723',
      dessert: '#FFB6C1',
      curry: '#FFB347',
      tomato: '#FF6B6B',
      coconut: '#FFF8DC',
      chocolate: '#7B3F00',
      cheese: '#FFD700'
    };
    
    return brothColors[bowl.broth.id] || '#F5E6D3';
  };
  
  return (
    <div className={cn('relative', sizeClasses[size])}>
      {/* Bowl Shadow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-6 bg-black/10 rounded-full blur-xl" />
      
      {/* Bowl Container */}
      <motion.div
        animate={isAnimating ? { rotate: [0, -5, 5, 0] } : {}}
        transition={{ duration: 0.5 }}
        className="relative w-full h-full"
      >
        {/* Bowl */}
        <div className="absolute inset-0 rounded-full bg-white shadow-2xl border-4 border-[#F4A261] overflow-hidden">
          {/* Broth */}
          <AnimatePresence mode="wait">
            {bowl.broth && (
              <motion.div
                key={bowl.broth.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-4 rounded-full"
                style={{ backgroundColor: getBrothColor() }}
              >
                {/* Broth ripple effect */}
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.5, 0.2, 0.5]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                  className="absolute inset-0 rounded-full"
                  style={{ 
                    backgroundColor: getBrothColor(),
                    filter: 'brightness(1.1)'
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Noodles Layer */}
          <AnimatePresence>
            {bowl.noodles && bowl.broth && (
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="absolute inset-8 flex items-center justify-center"
              >
                <svg
                  className="w-full h-full"
                  viewBox="0 0 100 100"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Noodle strands */}
                  <motion.path
                    d="M30,50 Q40,30 50,50 T70,50"
                    stroke="#F9E4B7"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                  <motion.path
                    d="M25,55 Q35,40 45,55 T65,55"
                    stroke="#F5D99B"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  />
                  <motion.path
                    d="M35,45 Q45,35 55,45 T75,45"
                    stroke="#F9E4B7"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  />
                </svg>
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Toppings */}
          <div className="absolute inset-6 pointer-events-none">
            <AnimatePresence>
              {bowl.toppings?.map((topping, index) => {
                const positions = [
                  { top: '20%', left: '30%' },
                  { top: '25%', right: '35%' },
                  { bottom: '35%', left: '25%' },
                  { bottom: '30%', right: '30%' },
                  { top: '40%', left: '45%' },
                  { top: '35%', right: '25%' },
                  { bottom: '40%', left: '40%' },
                  { bottom: '25%', right: '40%' }
                ];
                
                const position = positions[index % positions.length];
                
                return (
                  <motion.div
                    key={`${topping.id}-${index}`}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 180 }}
                    transition={{ 
                      duration: 0.3, 
                      delay: index * 0.1,
                      type: 'spring',
                      stiffness: 300
                    }}
                    className="absolute w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{
                      ...position,
                      backgroundColor: topping.color || '#FFB6C1',
                      color: 'white',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}
                  >
                    {topping.name.slice(0, 2).toUpperCase()}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
        
        {/* Steam Effect */}
        {steamAnimation && bowl.broth && (
          <div className="absolute -top-8 left-1/2 -translate-x-1/2">
            <motion.div
              animate={{
                y: [-5, -20],
                opacity: [0.6, 0],
                scale: [1, 1.5]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeOut'
              }}
              className="flex gap-2"
            >
              <div className="w-2 h-8 bg-gray-300 rounded-full" />
              <div className="w-2 h-10 bg-gray-300 rounded-full" />
              <div className="w-2 h-8 bg-gray-300 rounded-full" />
            </motion.div>
          </div>
        )}
      </motion.div>
      
      {/* Bowl Info */}
      {bowl.broth && (
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-center">
          <p className="text-sm font-medium text-gray-700">
            {bowl.broth.name} Base
          </p>
          {bowl.toppings && bowl.toppings.length > 0 && (
            <p className="text-xs text-gray-500">
              {bowl.toppings.length} topping{bowl.toppings.length !== 1 ? 's' : ''}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default BowlVisualization;