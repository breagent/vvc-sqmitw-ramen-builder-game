'use client';

import { FC, useState } from 'react';
import { motion } from 'framer-motion';
import VoteButtons from './VoteButtons';
import Badge from '@/components/ui/Badge';
import Icon from '@/components/ui/Icon';
import Button from '@/components/ui/Button';
import BowlVisualization from '@/components/builder/BowlVisualization';
import { RamenBowl } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';

interface BowlCardProps {
  bowl: RamenBowl;
  onShare: () => void;
  onVote: (type: 'up' | 'down') => void;
  userVote?: 'up' | 'down' | null;
}

const BowlCard: FC<BowlCardProps> = ({
  bowl,
  onShare,
  onVote,
  userVote
}) => {
  const [expanded, setExpanded] = useState(false);
  
  const totalScore = bowl.upvotes - bowl.downvotes;
  const isTrending = bowl.upvotes > 10 && totalScore > 5;
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
    >
      {/* Trending Badge */}
      {isTrending && (
        <div className="absolute top-4 right-4 z-10">
          <Badge type="achievement" size="sm">
            <Icon name="TrendingUp" size={14} className="mr-1" />
            Trending
          </Badge>
        </div>
      )}
      
      {/* Bowl Visualization */}
      <div 
        className="relative bg-gradient-to-br from-[#FFF8F3] to-[#FAF9F7] p-6 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex justify-center">
          <BowlVisualization bowl={bowl} size="sm" />
        </div>
      </div>
      
      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title and Creator */}
        <div>
          <h3 className="text-lg font-bold text-[#2D2A27] line-clamp-1">
            {bowl.name}
          </h3>
          {bowl.creatorName && (
            <p className="text-sm text-gray-500">
              by <span className="font-medium">{bowl.creatorName}</span>
            </p>
          )}
        </div>
        
        {/* Description */}
        {bowl.description && (
          <p className={cn(
            "text-sm text-gray-600",
            !expanded && "line-clamp-2"
          )}>
            {bowl.description}
          </p>
        )}
        
        {/* Expand/Collapse Button */}
        {bowl.description && bowl.description.length > 100 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-sm text-[#F4A261] hover:text-[#E76F51] font-medium"
          >
            {expanded ? 'Show less' : 'Show more'}
          </button>
        )}
        
        {/* Ingredients Preview */}
        <div className="flex flex-wrap gap-1">
          {bowl.broth && (
            <span className="inline-block px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full">
              {bowl.broth.name}
            </span>
          )}
          {bowl.noodles && (
            <span className="inline-block px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded-full">
              {bowl.noodles.name}
            </span>
          )}
          {bowl.toppings.slice(0, 3).map((topping) => (
            <span
              key={topping.id}
              className="inline-block px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full"
            >
              {topping.name}
            </span>
          ))}
          {bowl.toppings.length > 3 && (
            <span className="inline-block px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
              +{bowl.toppings.length - 3} more
            </span>
          )}
        </div>
        
        {/* Expanded Ingredients */}
        {expanded && bowl.toppings.length > 3 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="pt-2 border-t border-gray-100"
          >
            <p className="text-xs font-medium text-gray-500 mb-2">All Toppings:</p>
            <div className="flex flex-wrap gap-1">
              {bowl.toppings.map((topping) => (
                <span
                  key={topping.id}
                  className="inline-block px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full"
                >
                  {topping.name}
                </span>
              ))}
            </div>
          </motion.div>
        )}
        
        {/* Stats and Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <VoteButtons
            upvotes={bowl.upvotes}
            downvotes={bowl.downvotes}
            userVote={userVote}
            onVote={onVote}
            size="sm"
          />
          
          <Button
            onClick={onShare}
            variant="ghost"
            size="sm"
            className="flex items-center gap-1"
          >
            <Icon name="Share2" size={16} />
            Share
          </Button>
        </div>
        
        {/* Timestamp */}
        <p className="text-xs text-gray-400 text-center">
          {formatDistanceToNow(new Date(bowl.createdAt), { addSuffix: true })}
        </p>
      </div>
    </motion.div>
  );
};

export default BowlCard;