'use client';

import { FC, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import BowlCard from './BowlCard';
import ShareModal from './ShareModal';
import Loader from '@/components/ui/Loader';
import { useGalleryStore } from '@/lib/stores/galleryStore';
import { useInfiniteScroll } from '@/lib/hooks/useInfiniteScroll';
import { RamenBowl } from '@/lib/types';
import { generateShareUrl } from '@/lib/game-utils';

interface InfiniteScrollWrapperProps {
  initialBowls: RamenBowl[];
  sortBy: 'trending' | 'new' | 'top';
}

const InfiniteScrollWrapper: FC<InfiniteScrollWrapperProps> = ({
  initialBowls,
  sortBy
}) => {
  const { bowls, userVotes, loadBowls, loadMore, vote, setSort, isLoading, hasMore } = useGalleryStore();
  const [shareModal, setShareModal] = useState<{ isOpen: boolean; bowl: RamenBowl | null }>({
    isOpen: false,
    bowl: null
  });
  
  useEffect(() => {
    if (initialBowls.length > 0) {
      loadBowls(initialBowls);
    }
  }, [initialBowls, loadBowls]);
  
  useEffect(() => {
    setSort(sortBy);
  }, [sortBy, setSort]);
  
  const { ref } = useInfiniteScroll({
    onLoadMore: loadMore,
    hasMore,
    isLoading
  });
  
  const handleShare = (bowl: RamenBowl) => {
    setShareModal({ isOpen: true, bowl });
  };
  
  const handleVote = (bowlId: string, type: 'up' | 'down') => {
    vote(bowlId, type);
  };
  
  if (bowls.length === 0 && !isLoading) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-gray-500">No bowls yet! Be the first to create something amazing.</p>
      </div>
    );
  }
  
  return (
    <>
      {/* Masonry Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {bowls.map((bowl, index) => (
          <motion.div
            key={bowl.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <BowlCard
              bowl={bowl}
              onShare={() => handleShare(bowl)}
              onVote={(type) => handleVote(bowl.id, type)}
              userVote={userVotes.get(bowl.id)}
            />
          </motion.div>
        ))}
      </div>
      
      {/* Infinite Scroll Trigger */}
      {hasMore && (
        <div ref={ref} className="flex justify-center py-8">
          {isLoading && <Loader size="md" message="Loading more bowls..." />}
        </div>
      )}
      
      {/* Share Modal */}
      {shareModal.bowl && (
        <ShareModal
          isOpen={shareModal.isOpen}
          onClose={() => setShareModal({ isOpen: false, bowl: null })}
          shareUrl={generateShareUrl(shareModal.bowl.id)}
          bowlName={shareModal.bowl.name}
        />
      )}
    </>
  );
};

export default InfiniteScrollWrapper;