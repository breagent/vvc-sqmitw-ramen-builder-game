'use client';

import { FC, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Badge from '@/components/ui/Badge';
import Icon from '@/components/ui/Icon';
import { Achievement } from '@/lib/types';

interface AchievementNotificationProps {
  achievement: Achievement;
  isVisible: boolean;
  onDismiss: () => void;
}

const AchievementNotification: FC<AchievementNotificationProps> = ({
  achievement,
  isVisible,
  onDismiss
}) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onDismiss, 5000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onDismiss]);
  
  const getIcon = () => {
    const iconMap = {
      creation: 'ChefHat',
      social: 'Users',
      exploration: 'Compass',
      mastery: 'Trophy'
    };
    return iconMap[achievement.category] || 'Award';
  };
  
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="fixed top-24 right-4 z-50 max-w-sm"
        >
          <div className="bg-white rounded-xl shadow-2xl border-2 border-[#FFD700] overflow-hidden">
            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-100/20 to-transparent animate-shimmer" />
            
            {/* Header */}
            <div className="bg-gradient-to-r from-[#FFD700] to-[#FFA500] px-4 py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon name="Award" size={20} color="white" />
                  <span className="text-white font-bold">Achievement Unlocked!</span>
                </div>
                <button
                  onClick={onDismiss}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  <Icon name="X" size={18} />
                </button>
              </div>
            </div>
            
            {/* Content */}
            <div className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#FFD700] to-[#FFA500] rounded-full flex items-center justify-center">
                  <Icon name={getIcon() as any} size={24} color="white" />
                </div>
                
                <div className="flex-1">
                  <h3 className="font-bold text-[#2D2A27] mb-1">
                    {achievement.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">
                    {achievement.description}
                  </p>
                  <Badge type="points" size="sm">
                    +{achievement.points} XP
                  </Badge>
                </div>
              </div>
            </div>
            
            {/* Progress bar animation */}
            <motion.div
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 5, ease: 'linear' }}
              className="h-1 bg-gradient-to-r from-[#FFD700] to-[#FFA500] origin-left"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AchievementNotification;