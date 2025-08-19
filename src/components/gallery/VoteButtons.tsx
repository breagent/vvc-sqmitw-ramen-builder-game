'use client';

import { FC } from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { cn } from '@/lib/utils';

interface VoteButtonsProps {
  upvotes: number;
  downvotes: number;
  userVote?: 'up' | 'down' | null;
  onVote: (type: 'up' | 'down') => void;
  size?: 'sm' | 'md' | 'lg';
}

const VoteButtons: FC<VoteButtonsProps> = ({
  upvotes,
  downvotes,
  userVote,
  onVote,
  size = 'md'
}) => {
  const handleVote = (type: 'up' | 'down') => {
    onVote(type);
  };
  
  const buttonSize = size === 'sm' ? 'sm' : size === 'lg' ? 'md' : 'sm';
  const iconSize = size === 'sm' ? 16 : size === 'lg' ? 24 : 20;
  const textSize = size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-base' : 'text-sm';
  
  return (
    <div className="flex items-center gap-2">
      {/* Upvote button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => handleVote('up')}
        className={cn(
          'flex items-center gap-1 px-3 py-1.5 rounded-full transition-all duration-200',
          userVote === 'up' 
            ? 'bg-green-500 text-white shadow-md' 
            : 'bg-gray-100 text-gray-600 hover:bg-green-100 hover:text-green-600'
        )}
      >
        <motion.div
          animate={userVote === 'up' ? { rotate: [0, -10, 10, 0] } : {}}
          transition={{ duration: 0.3 }}
        >
          <Icon name="ThumbsUp" size={iconSize} />
        </motion.div>
        <span className={cn('font-semibold', textSize)}>{upvotes}</span>
      </motion.button>
      
      {/* Downvote button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => handleVote('down')}
        className={cn(
          'flex items-center gap-1 px-3 py-1.5 rounded-full transition-all duration-200',
          userVote === 'down' 
            ? 'bg-red-500 text-white shadow-md' 
            : 'bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-600'
        )}
      >
        <motion.div
          animate={userVote === 'down' ? { rotate: [0, -10, 10, 0] } : {}}
          transition={{ duration: 0.3 }}
        >
          <Icon name="ThumbsDown" size={iconSize} />
        </motion.div>
        <span className={cn('font-semibold', textSize)}>{downvotes}</span>
      </motion.button>
    </div>
  );
};

export default VoteButtons;