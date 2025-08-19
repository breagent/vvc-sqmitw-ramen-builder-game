'use client';

import { FC, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import Input from '@/components/ui/Input';
import { cn } from '@/lib/utils';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  shareUrl: string;
  bowlName: string;
}

const ShareModal: FC<ShareModalProps> = ({
  isOpen,
  onClose,
  shareUrl,
  bowlName
}) => {
  const [copied, setCopied] = useState(false);
  
  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [copied]);
  
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };
  
  const shareOnSocial = (platform: 'twitter' | 'facebook') => {
    const text = `Check out my ramen creation: ${bowlName}!`;
    const urls = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`
    };
    
    window.open(urls[platform], '_blank', 'width=600,height=400');
  };
  
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm z-50"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl z-50 border-3 border-[#F4A261]"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <Icon name="X" size={20} color="#5C5552" />
            </button>
            
            {/* Content */}
            <div className="space-y-4">
              {/* Title */}
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[#F4A261] to-[#E76F51] rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="Share2" size={32} color="white" />
                </div>
                <h3 className="text-2xl font-bold text-[#2D2A27]">Share Your Creation!</h3>
                <p className="text-gray-600 mt-2">Show off "{bowlName}" to the world</p>
              </div>
              
              {/* URL Input */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Share Link</label>
                <div className="flex gap-2">
                  <Input
                    value={shareUrl}
                    readOnly
                    className="flex-1 bg-gray-50"
                  />
                  <Button
                    onClick={handleCopy}
                    variant="primary"
                    size="md"
                    className="min-w-[80px]"
                  >
                    {copied ? (
                      <>
                        <Icon name="Check" size={16} />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Icon name="Copy" size={16} />
                        Copy
                      </>
                    )}
                  </Button>
                </div>
              </div>
              
              {/* Social Share Buttons */}
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700">Share on Social Media</p>
                <div className="flex gap-3">
                  <Button
                    onClick={() => shareOnSocial('twitter')}
                    variant="secondary"
                    className="flex-1 flex items-center justify-center gap-2"
                  >
                    <Icon name="Twitter" size={20} />
                    Twitter
                  </Button>
                  <Button
                    onClick={() => shareOnSocial('facebook')}
                    variant="secondary"
                    className="flex-1 flex items-center justify-center gap-2"
                  >
                    <Icon name="Facebook" size={20} />
                    Facebook
                  </Button>
                </div>
              </div>
              
              {/* Success message */}
              <AnimatePresence>
                {copied && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2"
                  >
                    <Icon name="CheckCircle" size={20} />
                    <span className="text-sm">Link copied to clipboard!</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ShareModal;