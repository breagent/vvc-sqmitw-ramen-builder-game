import { FC, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  type: 'achievement' | 'rank' | 'points';
  children: ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const Badge: FC<BadgeProps> = ({ 
  type, 
  children, 
  className,
  size = 'md' 
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-full';
  
  const types = {
    achievement: 'bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-white shadow-lg',
    rank: 'bg-[#2A9D8F] text-white',
    points: 'bg-[#F4A261] text-white'
  };
  
  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base'
  };
  
  return (
    <span
      className={cn(
        baseStyles,
        types[type],
        sizes[size],
        className
      )}
    >
      {children}
    </span>
  );
};

export default Badge;