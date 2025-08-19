'use client';

import { FC } from 'react';
import { motion } from 'framer-motion';
import Badge from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

interface LevelProgressBarProps {
  currentLevel: number;
  currentXP: number;
  requiredXP: number;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const LevelProgressBar: FC<LevelProgressBarProps> = ({
  currentLevel,
  currentXP,
  requiredXP,
  showLabel = true,
  size = 'md',
  className
}) => {
  const progress = (currentXP / requiredXP) * 100;
  
  const sizeClasses = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4'
  };
  
  return (
    <div className={cn('flex items-center gap-3', className)}>
      {showLabel && (
        <Badge type="rank" size={size === 'sm' ? 'sm' : 'md'}>
          Lvl {currentLevel}
        </Badge>
      )}
      
      <div className="flex-1">
        <div className={cn(
          'relative bg-gray-200 rounded-full overflow-hidden',
          sizeClasses[size]
        )}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#F4A261] to-[#E76F51]"
          >
            {/* Shimmer effect */}
            <motion.div
              animate={{
                x: ['0%', '100%']
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'linear'
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />
          </motion.div>
        </div>
        
        {size !== 'sm' && (
          <div className="flex justify-between mt-1">
            <span className="text-xs text-gray-500">
              {currentXP} / {requiredXP} XP
            </span>
            <span className="text-xs text-[#F4A261] font-semibold">
              {Math.round(progress)}%
            </span>
          </div>
        )}
      </div>
      
      {showLabel && currentLevel < 10 && (
        <Badge type="rank" size={size === 'sm' ? 'sm' : 'md'}>
          Lvl {currentLevel + 1}
        </Badge>
      )}
    </div>
  );
};

export default LevelProgressBar;