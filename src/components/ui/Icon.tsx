'use client';

import { FC } from 'react';
import * as LucideIcons from 'lucide-react';
import { cn } from '@/lib/utils';

interface IconProps {
  name: keyof typeof LucideIcons;
  size?: number;
  color?: string;
  className?: string;
}

const Icon: FC<IconProps> = ({ 
  name, 
  size = 24, 
  color, 
  className 
}) => {
  const IconComponent = LucideIcons[name] as any;
  
  if (!IconComponent) {
    console.warn(`Icon "${name}" not found in Lucide icons`);
    return null;
  }
  
  return (
    <IconComponent 
      size={size} 
      color={color} 
      className={cn('inline-block', className)}
    />
  );
};

export default Icon;